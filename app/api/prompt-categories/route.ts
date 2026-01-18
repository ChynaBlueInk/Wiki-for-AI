// app/api/prompt-categories/route.ts
export const runtime="nodejs"
export const dynamic="force-dynamic"

import {NextResponse}from "next/server"
import {DynamoDBClient}from "@aws-sdk/client-dynamodb"
import {DynamoDBDocumentClient,PutCommand,ScanCommand}from "@aws-sdk/lib-dynamodb"

const REGION=process.env.AWS_REGION||"ap-southeast-2"
const TABLE=process.env.DDB_PROMPT_CATEGORIES_TABLE||"PromptCategories"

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

function normaliseCategoryName(v:any){
  const s=String(v||"").trim()
  if(!s)return""
  return s
    .replace(/\s+/g," ")
    .replace(/\u00A0/g," ")
    .trim()
}

export async function GET(){
  try{
    const result=await ddbDoc.send(new ScanCommand({TableName:TABLE}))
    const items=(result.Items||[])as any[]

    const categories=items
      .map((it)=>String(it.categoryName||"").trim())
      .filter((v)=>v.length>0)
      .sort((a,b)=>a.localeCompare(b))

    return NextResponse.json({ok:true,categories})
  }catch(err:any){
    return jsonError("Failed to fetch prompt categories.",500,err?.message||err)
  }
}

export async function POST(req:Request){
  try{
    const body=await req.json().catch(()=>null)as any
    const categoryName=normaliseCategoryName(body?.categoryName)

    if(!categoryName){
      return jsonError("categoryName is required.",400)
    }

    const now=new Date().toISOString()

    await ddbDoc.send(new PutCommand({
      TableName:TABLE,
      Item:{
        categoryName,
        createdAt:now,
        description:body?.description?String(body.description).trim():undefined,
      },
    }))

    return NextResponse.json({ok:true,categoryName})
  }catch(err:any){
    return jsonError("Failed to create prompt category.",500,err?.message||err)
  }
}
