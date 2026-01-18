// components/PromptCard.tsx
"use client";

import {useMemo,useState,useEffect}from "react"
import {Card,Button,Modal,Badge,Form}from "react-bootstrap"

interface PromptCardProps{
  promptId?:string
  title:string
  text:string
  category:string
  submittedBy?:string
  createdAt?:string
}

export default function PromptCard({
  title,
  text,
  category,
  submittedBy="Anonymous",
  createdAt="N/A",
}:PromptCardProps){
  const[show,setShow]=useState(false)
  const[draftText,setDraftText]=useState(text)

  useEffect(()=>{
    if(show){
      setDraftText(text)
    }
  },[show,text])

  const preview=useMemo(()=>{
    const t=(text||"").trim()
    if(t.length<=140)return t
    return `${t.slice(0,140)}...`
  },[text])

  const handleCopy=async()=>{
    try{
      await navigator.clipboard.writeText(draftText)
      alert("Prompt copied to clipboard!")
    }catch(err){
      alert("Failed to copy prompt.")
    }
  }

  const handleClose=()=>{
    setShow(false)
  }

  const handleReset=()=>{
    setDraftText(text)
  }

  return(
    <>
      <Card className="mb-4 shadow">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start gap-2">
            <div>
              <Card.Title
                role="button"
                onClick={()=>setShow(true)}
                className="mb-1"
                style={{cursor:"pointer"}}
              >
                {title}
              </Card.Title>
              <div className="d-flex flex-wrap gap-2 align-items-center">
                <Badge bg="secondary">{category}</Badge>
                <span className="text-muted small">
                  Submitted by {submittedBy} on {createdAt}
                </span>
              </div>
            </div>

            <Button variant="outline-dark" size="sm" onClick={()=>setShow(true)}>
              Open
            </Button>
          </div>

          <Card.Text className="mt-3" style={{whiteSpace:"pre-wrap"}}>
            {preview}
          </Card.Text>

          <div className="d-flex flex-wrap gap-2 mt-3">
            <Button variant="outline-primary" onClick={async()=>{
              try{
                await navigator.clipboard.writeText(text)
                alert("Prompt copied to clipboard!")
              }catch(err){
                alert("Failed to copy prompt.")
              }
            }}>
              📋 Copy Saved Prompt
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <Badge bg="secondary">{category}</Badge>
            <span className="text-muted small">
              Submitted by {submittedBy} on {createdAt}
            </span>
          </div>

          <Form.Group>
            <Form.Label className="fw-semibold">Edit (temporary)</Form.Label>
            <Form.Control
              as="textarea"
              rows={10}
              value={draftText}
              onChange={(e)=>setDraftText(e.target.value)}
              style={{fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"}}
            />
            <div className="mt-2 text-muted small">
              Changes here are not saved. Closing will revert to the original.
            </div>
          </Form.Group>
        </Modal.Body>

        <Modal.Footer className="d-flex justify-content-between">
          <div className="d-flex gap-2">
            <Button variant="outline-secondary" onClick={handleReset}>
              Reset
            </Button>
          </div>

          <div className="d-flex gap-2">
            <Button variant="outline-primary" onClick={handleCopy}>
              📋 Copy Edited Prompt
            </Button>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  )
}
