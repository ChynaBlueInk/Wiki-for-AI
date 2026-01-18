// app/api/prompts/route.ts
export const runtime="nodejs"
export const dynamic="force-dynamic"

import {NextResponse}from "next/server"
import {DynamoDBClient}from "@aws-sdk/client-dynamodb"
import {DynamoDBDocumentClient,PutCommand,ScanCommand}from "@aws-sdk/lib-dynamodb"

const REGION=process.env.AWS_REGION||"ap-southeast-2"
const TABLE=process.env.DDB_PROMPTS_TABLE||"PromptLibrary"

const ddbDoc=DynamoDBDocumentClient.from(
  new DynamoDBClient({region:REGION}),
  {marshallOptions:{removeUndefinedValues:true}}
)

function jsonError(message:string,status:number,debug?:any){
  return NextResponse.json(
    debug?{ok:false,error:message,debug}:{ok:false,error:message},
    {status}
  )
}

function safeStr(v:any){
  if(v===null||v===undefined)return""
  return String(v)
}

function makePromptId(){
  const ts=Date.now().toString(36)
  const rnd=Math.random().toString(16).slice(2,10)
  return `prompt-${ts}-${rnd}`
}

export async function GET(){
  try{
    const result=await ddbDoc.send(new ScanCommand({TableName:TABLE}))
    const items=(result.Items||[])as any[]

    items.sort((a,b)=>{
      const da=String(a.createdAt||"")
      const db=String(b.createdAt||"")
      return db.localeCompare(da)
    })

    return NextResponse.json({ok:true,items})
  }catch(err:any){
    return jsonError("Failed to fetch prompts.",500,err?.message||err)
  }
}

export async function POST(req:Request){
  try{
    const body=await req.json().catch(()=>null)as any

    const title=safeStr(body?.title).trim()
    const promptText=safeStr(body?.promptText||body?.text).trim()
    const category=safeStr(body?.category).trim()
    const promptType=(safeStr(body?.promptType).trim()||"text").toLowerCase()

    if(!title)return jsonError("title is required.",400)
    if(!promptText)return jsonError("promptText is required.",400)
    if(!category)return jsonError("category is required.",400)
    if(promptType!=="text"&&promptType!=="image")return jsonError("promptType must be 'text' or 'image'.",400)

    const now=new Date().toISOString()
    const promptId=makePromptId()

    const item={
      promptId,
      title,
      promptText,
      category,
      promptType,
      description:body?.description?safeStr(body.description).trim():undefined,
      tags:Array.isArray(body?.tags)?body.tags.map((t:any)=>safeStr(t).trim()).filter((v:string)=>v):undefined,
      submittedBy:body?.submittedBy?safeStr(body.submittedBy).trim():undefined,
      createdAt:now,
      featured:!!body?.featured,
      exampleOutput:body?.exampleOutput?safeStr(body.exampleOutput).trim():undefined,
      exampleImageUrl:body?.exampleImageUrl?safeStr(body.exampleImageUrl).trim():undefined,
    }

    await ddbDoc.send(new PutCommand({
      TableName:TABLE,
      Item:item,
    }))

    return NextResponse.json({ok:true,item})
  }catch(err:any){
    return jsonError("Failed to create prompt.",500,err?.message||err)
  }
}
