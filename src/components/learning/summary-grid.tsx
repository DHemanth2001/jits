import { Card, CardContent} from "@/components/ui/card"
import { BookOpen, ClipboardList, Code, Home, Video } from "lucide-react"
import { useNavigate } from "react-router-dom"

const summaryItems = [
  {
    label: "Classes",
    value: 3,
    icon: Home,
    iconColor: "bg-gradient-to-br from-purple-200 to-purple-400",
    iconBgColor: "text-white",
    cardColor: "bg-gradient-to-br from-purple-100 to-purple-200",
    link: "/classes"
  },
  { 
    label: "Quizzes", 
    value: 12, 
    icon: BookOpen, 
    iconColor: "bg-gradient-to-br from-blue-200 to-blue-500", 
    iconBgColor: "text-white",
    cardColor: "bg-gradient-to-br from-blue-100 to-blue-200",
    link: "/quizzes"
  },
  { 
    label: "Projects", 
    value: 8, 
    icon: ClipboardList, 
    iconColor: "bg-gradient-to-br from-emerald-200 to-emerald-500", 
    iconBgColor: "text-white",
    cardColor: "bg-gradient-to-br from-emerald-100 to-emerald-200",
    link: "/projects"
  },
  { 
    label: "Codelab", 
    value: 15, 
    icon: Code, 
    iconColor: "bg-gradient-to-br from-amber-200 to-amber-500", 
    iconBgColor: "text-white",
    cardColor: "bg-gradient-to-br from-amber-100 to-amber-200",
    link: "/codelab"
  },
  { 
    label: "Recordings", 
    value: 24, 
    icon: Video, 
    iconColor: "bg-gradient-to-br from-rose-200 to-rose-500", 
    iconBgColor: "text-white",
    cardColor: "bg-gradient-to-br from-rose-100 to-rose-200",
    link: "/recordings"
  },
]

export function SummaryGrid() {
  const navigate = useNavigate();
  return (
    <section className="grid gap-4 grid-cols-5">
      {summaryItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <Card key={item.label} className={`rounded-2xl border-0 ${item.cardColor} shadow-lg cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 group`} onClick={() => navigate(item.link)}>
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-3">
                {/* Icon with enhanced styling */}
                <div className={`w-20 h-20 rounded-2xl ${item.iconColor} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`h-8 w-8 ${item.iconBgColor} drop-shadow-sm`} />
                </div>
                
                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-200">{item.label}</h3>
                
                {/* Value */}
                <p className="text-2xl font-black text-gray-900 group-hover:text-gray-950 transition-colors duration-200">{item.value}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  )
}
