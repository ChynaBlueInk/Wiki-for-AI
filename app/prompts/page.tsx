// app/prompts/page.tsx
"use client";

import PromptCard from "@/components/PromptCard"
import {Container,Row,Col,Form,Button}from "react-bootstrap"
import {useEffect,useMemo,useState}from "react"
import Link from "next/link"

type AwsPrompt={
  promptId:string
  title:string
  promptText:string
  category:string
  promptType?:string
  submittedBy?:string
  createdAt?:string
  description?:string
  tags?:string[]
}

function safeStr(v:any){
  if(v===null||v===undefined)return""
  return String(v)
}

export default function PromptEngineeringPage(){
  const[selectedCategory,setSelectedCategory]=useState<string>("All")
  const[searchQuery,setSearchQuery]=useState<string>("")
  const[prompts,setPrompts]=useState<AwsPrompt[]>([])
  const[loading,setLoading]=useState(true)
  const[error,setError]=useState("")

  useEffect(()=>{
    let mounted=true

    async function load(){
      setLoading(true)
      setError("")
      try{
        const res=await fetch("/api/prompts",{cache:"no-store"})
        const data=await res.json()
        if(!mounted)return
        if(!res.ok||!data?.ok){
          setError("Could not load prompts.")
          setPrompts([])
          setLoading(false)
          return
        }
        setPrompts((data.items||[])as AwsPrompt[])
        setLoading(false)
      }catch(e:any){
        if(!mounted)return
        setError("Could not load prompts.")
        setPrompts([])
        setLoading(false)
      }
    }

    load()
    return()=>{mounted=false}
  },[])

  const uniqueCategories=useMemo(()=>{
    const cats=Array.from(new Set(prompts.map((p)=>safeStr(p.category)).filter(Boolean))).sort()
    return["All",...cats]
  },[prompts])

  const filteredPrompts=useMemo(()=>{
    const q=searchQuery.toLowerCase().trim()

    return prompts.filter((p)=>{
      const matchesCategory=
        selectedCategory==="All"||safeStr(p.category)===selectedCategory

      const haystack=[
        safeStr(p.title),
        safeStr(p.promptText),
        safeStr(p.category),
        (p.tags||[]).map(safeStr).join(" "),
      ].join(" ").toLowerCase()

      const matchesSearch=!q||haystack.includes(q)
      return matchesCategory&&matchesSearch
    })
  },[prompts,searchQuery,selectedCategory])

  return(
    <Container className="py-5">
      <h1 className="mb-2 text-center">🎯 Prompt Library</h1>
      <p className="lead text-center mb-4">
        Browse prompts stored in AWS. Open a prompt to tweak it, copy it, then close to revert.
      </p>

      <div className="text-center mb-4 d-flex gap-2 justify-content-center flex-wrap">
        <Link href="/prompts/new" passHref legacyBehavior>
          <Button variant="success">➕ Create New Prompt</Button>
        </Link>
        <Link href="/prompts/guide" passHref legacyBehavior>
          <Button variant="info">🔍 Learn Prompt Tips</Button>
        </Link>
      </div>

      <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 mb-4">
        <Form.Select
          style={{maxWidth:"300px"}}
          value={selectedCategory}
          onChange={(e)=>setSelectedCategory(e.target.value)}
          disabled={loading||uniqueCategories.length<=1}
        >
          {uniqueCategories.map((cat)=>(
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Form.Select>

        <Form.Control
          type="text"
          placeholder="Search prompts..."
          value={searchQuery}
          onChange={(e)=>setSearchQuery(e.target.value)}
          style={{maxWidth:"300px"}}
          disabled={loading}
        />
      </div>

      {error?(
        <div className="text-center text-danger mb-4">{error}</div>
      ):null}

      {loading?(
        <div className="text-center text-muted">Loading prompts...</div>
      ):(
        <Row>
          {filteredPrompts.map((prompt)=>(
            <Col key={prompt.promptId} xs={12} md={6} lg={4}>
              <PromptCard
                title={safeStr(prompt.title)}
                text={safeStr(prompt.promptText)}
                category={safeStr(prompt.category)}
                submittedBy={safeStr(prompt.submittedBy)||"Anonymous"}
                createdAt={safeStr(prompt.createdAt||"").slice(0,10)||"N/A"}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}
