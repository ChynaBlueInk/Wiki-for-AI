// app/prompts/new/page.tsx
"use client";

import {useMemo,useState}from "react"
import {Container,Form,Button,Alert}from "react-bootstrap"
import {useRouter}from "next/navigation"

type UserPrompt={
  promptId:string
  title:string
  text:string
  category:string
  submittedBy?:string
  createdAt?:string
}

function slugify(v:string){
  return v
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g,"")
    .replace(/\s+/g,"-")
    .replace(/-+/g,"-")
    .slice(0,80)
}

export default function NewPromptPage(){
  const router=useRouter()
  const[title,setTitle]=useState("")
  const[text,setText]=useState("")
  const[category,setCategory]=useState("Writing")
  const[submittedBy,setSubmittedBy]=useState("")
  const[error,setError]=useState("")
  const[saved,setSaved]=useState(false)

  const promptId=useMemo(()=>{
    const base=slugify(title||"new-prompt")
    const suffix=Math.random().toString(16).slice(2,8)
    return `${base}-${suffix}`
  },[title])

  const handleSave=()=>{
    setError("")
    setSaved(false)

    if(!title.trim())return setError("Please add a title.")
    if(!text.trim())return setError("Please add the prompt text.")
    if(!category.trim())return setError("Please choose a category.")

    const now=new Date().toISOString()

    const newPrompt:UserPrompt={
      promptId,
      title:title.trim(),
      text:text.trim(),
      category:category.trim(),
      submittedBy:(submittedBy||"Anonymous").trim(),
      createdAt:now.slice(0,10),
    }

    try{
      const key="userPrompts"
      const existingRaw=localStorage.getItem(key)
      const existing:UserPrompt[]=existingRaw?JSON.parse(existingRaw):[]
      localStorage.setItem(key,JSON.stringify([newPrompt,...existing]))
      setSaved(true)
      router.push("/prompts")
    }catch(e:any){
      setError("Could not save this prompt in your browser.")
    }
  }

  return(
    <Container className="py-5" style={{maxWidth:720}}>
      <h1 className="mb-3 text-center">➕ Create a New Prompt</h1>
      <p className="text-center text-muted mb-4">
        This saves to your browser only (localStorage). It won’t affect DynamoDB yet.
      </p>

      {error?(<Alert variant="danger">{error}</Alert>):null}
      {saved?(<Alert variant="success">Saved!</Alert>):null}

      <Form>
        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Title</Form.Label>
          <Form.Control
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="e.g. Lesson plan in 5 minutes"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Category</Form.Label>
          <Form.Select value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value="Business">Business</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Fun">Fun</option>
            <option value="Creative">Creative</option>
            <option value="Future Planning">Future Planning</option>
            <option value="Writing">Writing</option>
            <option value="Productivity">Productivity</option>
            <option value="Marketing">Marketing</option>
            <option value="Social Media">Social Media</option>
            <option value="Engagement">Engagement</option>
            <option value="Humour">Humour</option>
            <option value="Visual Content">Visual Content</option>
            <option value="Storytelling">Storytelling</option>
            <option value="UX / Advanced">UX / Advanced</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">Prompt text</Form.Label>
          <Form.Control
            as="textarea"
            rows={10}
            value={text}
            onChange={(e)=>setText(e.target.value)}
            placeholder="Write the full prompt here..."
            style={{fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"}}
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="fw-semibold">Submitted by (optional)</Form.Label>
          <Form.Control
            value={submittedBy}
            onChange={(e)=>setSubmittedBy(e.target.value)}
            placeholder="e.g. Cheryl / Admin / L&D Team"
          />
        </Form.Group>

        <div className="d-flex gap-2 justify-content-center">
          <Button variant="primary" onClick={handleSave}>
            Save Prompt
          </Button>
          <Button variant="outline-secondary" onClick={()=>router.push("/prompts")}>
            Cancel
          </Button>
        </div>
      </Form>
    </Container>
  )
}
