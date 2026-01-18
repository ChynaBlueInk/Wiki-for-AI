// app/prompts/guide/page.tsx
"use client";

import { Accordion, Container, Button } from "react-bootstrap";
import Link from "next/link";

export default function PromptGuidePage() {
  return (
    <Container className="py-5">
      <h1 className="text-center mb-4">📚 Prompt Engineering Guide</h1>
      <div className="text-center mb-4">
        <Link href="/prompts" passHref legacyBehavior>
          <Button variant="secondary">⬅ Back to Prompt Library</Button>
        </Link>
      </div>

      <Accordion defaultActiveKey="0">
        <Accordion.Item eventKey="0">
          <Accordion.Header>How to Generate Attention-Grabbing Headlines</Accordion.Header>
          <Accordion.Body>
            <p>A strong headline is crucial for grabbing attention and encouraging clicks. Here’s how to make them compelling:</p>
            <ul>
              <li>Identify your audience’s pain points or interests.</li>
              <li>Use emotion-evoking power words like “proven,” “ultimate,” or “essential.”</li>
              <li>Use numbers or lists: e.g., “7 Best Ways to…”</li>
              <li>Try different formats: questions, how-tos, bold statements.</li>
              <li>A/B test headlines to find what performs best.</li>
            </ul>
            <p>Prompt examples:</p>
            <ul>
              <li>“Create five attention-grabbing headlines for an article on [topic].”</li>
              <li>“List ten catchy titles for a social media post about [specific issue].”</li>
              <li>“Draft a clickable headline that emphasizes urgency.”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>Prompts for Engaging Social Media Posts</Accordion.Header>
          <Accordion.Body>
            <p>Great social media posts invite engagement. Use these ideas to spark conversations:</p>
            <ul>
              <li>“Write a thought-provoking question related to [topic].”</li>
              <li>“Create a poll idea about [subject] to boost interaction.”</li>
              <li>“Draft an image caption that invites viewers to share.”</li>
              <li>“Generate a meme concept about [popular trend].”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>Creative Storytelling Prompts for Viral Videos</Accordion.Header>
          <Accordion.Body>
            <p>Storytelling makes content memorable. Here are prompts to help:</p>
            <ul>
              <li>“Write a short script for a video that tells a personal story about [experience].”</li>
              <li>“Create a character profile who faces a challenge.”</li>
              <li>“Outline a seven-part documentary series on [issue].”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3">
          <Accordion.Header>Using Humor in Your Content</Accordion.Header>
          <Accordion.Body>
            <p>Humour boosts relatability and shareability:</p>
            <ul>
              <li>“Create a funny meme exaggerating a relatable experience.”</li>
              <li>“Write a parody of a well-known trend focused on [theme].”</li>
              <li>“Draft a light-hearted story with witty dialogue.”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="4">
          <Accordion.Header>Crafting Compelling Calls to Action</Accordion.Header>
          <Accordion.Body>
            <p>Effective CTAs guide your audience. Keep them:</p>
            <ul>
              <li>Clear and direct</li>
              <li>Urgent with action verbs</li>
              <li>Personalised (“you”, “your”)</li>
            </ul>
            <p>Prompts:</p>
            <ul>
              <li>“Write a persuasive CTA for a guide on [topic].”</li>
              <li>“Create urgency in a CTA for [offer].”</li>
              <li>“Draft a CTA encouraging newsletter signups.”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="5">
          <Accordion.Header>Using Trending Topics in Your Prompts</Accordion.Header>
          <Accordion.Body>
            <p>Trending topics improve visibility. Strategies include:</p>
            <ul>
              <li>Stay current with news and social feeds.</li>
              <li>Act fast and make it relevant to your brand.</li>
              <li>Encourage UGC (user-generated content).</li>
            </ul>
            <p>Prompt examples:</p>
            <ul>
              <li>“Draft an opinion piece on [trending issue].”</li>
              <li>“Create a post referencing the latest trend in [niche].”</li>
              <li>“Write a blog post about a recent trend and its relevance.”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="6">
          <Accordion.Header>Prompting for Visual Content</Accordion.Header>
          <Accordion.Body>
            <p>Visuals catch attention fast. Design ideas include:</p>
            <ul>
              <li>Use bold colours and readable text.</li>
              <li>Make infographics digestible.</li>
              <li>Use visual storytelling for emotional impact.</li>
            </ul>
            <p>Prompts:</p>
            <ul>
              <li>“Design an infographic that shows [data].”</li>
              <li>“Create illustrations that depict [scenario].”</li>
              <li>“Generate a visual storyboard for [theme].”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="7">
          <Accordion.Header>Case Study-Based Prompting</Accordion.Header>
          <Accordion.Body>
            <p>Study what’s worked before. Prompt ideas:</p>
            <ul>
              <li>“Outline a case study of a viral campaign in [industry].”</li>
              <li>“List key takeaways from [viral content example].”</li>
              <li>“Draft a checklist based on successful content.”</li>
            </ul>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </Container>
  );
}
