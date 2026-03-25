import OpenAI from "openai"

const openai = new OpenAI({
apiKey: "YOUR_OPENAI_API_KEY",
})

export const generateReply = async (message) => {
try {
const completion = await openai.chat.completions.create({
model: "gpt-4o-mini",
messages: [
{
role: "system",
content:
"You are a professional spa sales assistant. Reply politely, short, and try to convert customer into booking.",
},
{
role: "user",
content: message,
},
],
})

```
return completion.choices[0].message.content
```

} catch (err) {
console.error("AI Error:", err.message)
return "Thank you for contacting us. How can I assist you?"
}
}

export const generateAIReply = async ({ lead, message }) => {
  try {
    return "Thanks for your message! How can I help you today?"
  } catch (err) {
    console.error("AI ERROR:", err)
    return "Sorry, something went wrong."
  }
}
