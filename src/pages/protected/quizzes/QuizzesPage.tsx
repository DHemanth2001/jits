import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/header/Header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const quizzes = [
  {
    id: 1,
    title: "Calculus II - Midterm",
    dueDate: "Due: October 28, 2023",
    status: "active",
    buttonText: "Start Quiz",
    buttonColor: "bg-indigo-600 hover:bg-indigo-700"
  },
  {
    id: 2,
    title: "History of Art - Chapter 5",
    dueDate: "Due: November 2, 2023",
    status: "active",
    buttonText: "Start Quiz",
    buttonColor: "bg-indigo-600 hover:bg-indigo-700"
  },
  {
    id: 3,
    title: "Intro to Physics - Final",
    dueDate: "Completed on: October 15, 2023",
    status: "completed",
    buttonText: "Completed",
    buttonColor: "text-green-500 bg-transparent"
  }
]

export default function QuizzesPage() {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-6 px-6 py-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Quizzes</h1>
          </div>

          <div className="space-y-4">
            {quizzes.map((quiz) => (
              <Card key={quiz.id} className={`rounded-xl border-0 ${quiz.status === 'completed' ? 'bg-white' : 'bg-white'}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <h3 className={`text-lg font-semibold ${
                        quiz.status === 'completed' ? 'text-gray-900' : 'text-gray-900'
                      }`}>
                        {quiz.title}
                      </h3>
                      <p className={`text-sm ${
                        quiz.status === 'completed' ? 'text-gray-600' : 'text-gray-600'
                      }`}>
                        {quiz.dueDate}
                      </p>
                    </div>
                    
                    <Button 
                      className={`px-6 py-2 rounded-lg font-medium text-md transition-colors duration-200 ${
                        quiz.status === 'completed' 
                          ? quiz.buttonColor 
                          : `${quiz.buttonColor} text-white`
                      }`}
                      variant={quiz.status === 'completed' ? 'ghost' : 'default'}
                    >
                      {quiz.buttonText}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
