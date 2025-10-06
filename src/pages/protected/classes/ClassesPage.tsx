import { Sidebar } from "@/components/dashboard/Sidebar"
import { Header } from "@/components/header/Header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Video, MoreHorizontal } from "lucide-react"

const classes = [
    {
        id: 1,
        title: "Design Principles Class",
        time: "10:00 AM - 11:30 AM",
        type: "Online Meeting",
        status: "live",
        buttonText: "Join Now",
        buttonColor: "bg-indigo-600 hover:bg-indigo-700 text-white"
    },
    {
        id: 2,
        title: "Mock Interview with Jane",
        time: "2:00 PM - 2:30 PM",
        type: "Online Meeting",
        status: "upcoming",
        date: "28",
        month: "OCT",
        buttonText: "Join Now",
        buttonColor: "bg-gray-300 text-white hover:bg-gray-200"
    },
    {
        id: 3,
        title: "Calculus II Class",
        time: "1:00 PM - 2:30 PM",
        type: "Online Meeting",
        status: "upcoming",
        date: "02",
        month: "NOV",
        buttonText: "Join Now",
        buttonColor: "bg-gray-300 text-white hover:bg-gray-200"
    },
    {
        id: 4,
        title: "Mock Interview with John",
        time: "11:00 AM - 11:30 AM",
        type: "Online Meeting",
        status: "upcoming",
        date: "05",
        month: "NOV",
        buttonText: "Join Now",
        buttonColor: "bg-gray-300 text-white hover:bg-gray-200"
    }
]

export default function ClassesPage() {
    return (
        <div className="flex min-h-screen bg-[#F3F4F6]">
            <Sidebar />
            <div className="flex flex-1 flex-col">
                <Header />
                <main className="flex flex-1 flex-col gap-6 px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-semibold text-foreground">Classes</h1>
                    </div>

                    <Card className="rounded-xl bg-white">
                        <CardContent className="p-6">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Meetings</h2>

                            <div className="space-y-3">
                                {classes.map((classItem) => (
                                    <div key={classItem.id} className="bg-gray-50 rounded-lg p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                {/* Status Tag */}
                                                {classItem.status === 'live' ? (
                                                    <div className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold uppercase min-w-[40px] min-h-[40px] flex items-center justify-center">
                                                        LIVE
                                                    </div>
                                                ) : (
                                                    <div className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-center min-w-[40px] min-h-[40px] flex flex-col items-center justify-center">
                                                        <div className="text-sm font-bold">{classItem.date}</div>
                                                        <div className="text-xs">{classItem.month}</div>
                                                    </div>
                                                )}

                                                {/* Meeting Details */}
                                                <div className="flex flex-col">
                                                    <h3 className="font-semibold text-gray-800">{classItem.title}</h3>
                                                    <p className="text-sm text-gray-600">{classItem.time}</p>
                                                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                                                        <Video className="h-4 w-4" />
                                                        <span>{classItem.type}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex items-center space-x-2">
                                                <Button
                                                    className={`px-4 py-2 rounded-lg font-medium ${classItem.buttonColor}`}
                                                >
                                                    {classItem.buttonText}
                                                </Button>
                                                <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200">
                                                    <MoreHorizontal className="h-4 w-4 text-gray-600" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </div>
    )
}
