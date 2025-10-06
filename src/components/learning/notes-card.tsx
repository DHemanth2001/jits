import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const notes = [
  {
    title: "Physics Study Notes",
    desc: "Review of chapter 3 and 4 for the upcoming exam.",
    bgColor: "bg-yellow-100",
    titleColor: "text-yellow-800",
    descColor: "text-yellow-700",
  },
  {
    title: "Project Ideas",
    desc: "Brainstorming session for the final project. Think about AI integrations.",
    bgColor: "bg-blue-100",
    titleColor: "text-blue-800",
    descColor: "text-blue-700",
  },
  {
    title: "Lab Report Outline",
    desc: "Introduction, methodology, results, discussion.",
    bgColor: "bg-green-100",
    titleColor: "text-green-800",
    descColor: "text-green-700",
  },
] as const

export function NotesCard() {
  return (
    <Card className="rounded-xl">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">Notes</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {notes.map((note) => (
          <div
            key={note.title}
            className={`rounded-lg p-4 ${note.bgColor} shadow-sm`}
          >
            <h3 className={`font-bold text-lg ${note.titleColor} mb-2`}>
              {note.title}
            </h3>
            <p className={`text-sm ${note.descColor}`}>
              {note.desc}
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
