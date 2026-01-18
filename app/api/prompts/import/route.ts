// app/api/prompts/import/route.ts
export const runtime="nodejs"
export const dynamic="force-dynamic"

import {NextResponse}from "next/server"
import {DynamoDBClient}from "@aws-sdk/client-dynamodb"
import {DynamoDBDocumentClient,PutCommand}from "@aws-sdk/lib-dynamodb"
import {prompts}from "@/lib/prompts"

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

function toPromptId(seed:string){
  const s=safeStr(seed).toLowerCase().trim()
  const cleaned=s
    .replace(/[^a-z0-9\s-]/g,"")
    .replace(/\s+/g,"-")
    .replace(/-+/g,"-")
    .slice(0,80)
  const suffix=Math.random().toString(16).slice(2,8)
  return `import-${cleaned||"prompt"}-${suffix}`
}

export async function POST(req:Request){
  try{
    const body=await req.json().catch(()=>({}))as any
    const mode=safeStr(body?.mode||"preview")

    const mapped=prompts.map((p)=>({
      promptId:toPromptId(p.promptId||p.title),
      title:safeStr(p.title).trim(),
      promptText:safeStr(p.text).trim(),
      category:safeStr(p.category).trim()||"Uncategorised",
      promptType:"text",
      submittedBy:safeStr(p.submittedBy).trim()||"Imported",
      createdAt:p.createdAt?`${safeStr(p.createdAt).trim()}T00:00:00.000Z`:new Date().toISOString(),
      featured:false,
      tags:undefined,
    }))

    if(mode==="preview"){
      return NextResponse.json({ok:true,mode:"preview",count:mapped.length,sample:mapped.slice(0,3)})
    }

    let created=0
    for(const item of mapped){
      await ddbDoc.send(new PutCommand({TableName:TABLE,Item:item}))
      created++
    }

    return NextResponse.json({ok:true,mode:"imported",created})
  }catch(err:any){
    return jsonError("Failed to import prompts.",500,err?.message||err)
  }
}
