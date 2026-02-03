"use client"

import React from "react"

import { useState } from "react"
import { Send, MessageSquare, User, Mail } from "lucide-react"
import { Button } from "../components/ui/Button"

export function FeedbackForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName("")
      setEmail("")
      setMessage("")
    }, 3000)
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <div className="bg-tp-card/80 backdrop-blur-xl border border-tp-border rounded-2xl p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-tp-accent/20 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-tp-accent" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-tp-text">Send Feedback</h2>
            <p className="text-sm text-tp-muted">We'd love to hear from you</p>
          </div>
        </div>

        {submitted ? (
          <div className="py-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-tp-success/20 flex items-center justify-center">
              <Send className="w-8 h-8 text-tp-success" />
            </div>
            <h3 className="text-lg font-bold text-tp-text mb-2">Thank you!</h3>
            <p className="text-tp-muted">Your feedback has been submitted.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-tp-text">
                <User className="w-4 h-4 text-tp-muted" />
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="bg-tp-bg border-tp-border text-tp-text placeholder:text-tp-muted focus:border-tp-accent focus:ring-tp-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-tp-text">
                <Mail className="w-4 h-4 text-tp-muted" />
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="bg-tp-bg border-tp-border text-tp-text placeholder:text-tp-muted focus:border-tp-accent focus:ring-tp-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-tp-text">
                <MessageSquare className="w-4 h-4 text-tp-muted" />
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what you think..."
                required
                rows={4}
                className="bg-tp-bg border-tp-border text-tp-text placeholder:text-tp-muted focus:border-tp-accent focus:ring-tp-accent resize-none"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-tp-accent text-tp-bg hover:opacity-90 font-medium"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Feedback
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
