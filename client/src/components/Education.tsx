import { Card } from "@/components/ui/card";
import { Award, BookOpen, GraduationCap, Trophy } from "lucide-react";

export default function Education() {
  const achievements = [
    {
      icon: GraduationCap,
      title: "CBSE Board (10th)",
      score: "96%",
      description: "Strong foundation in sciences",
    },
    {
      icon: BookOpen,
      title: "RSML, Latur",
      score: "Admission",
      description: "One of Maharashtra's most prestigious institutes",
    },
    {
      icon: Trophy,
      title: "NEET Examination",
      score: "99.98%ile",
      description: "Exceptional national-level performance",
    },
    {
      icon: Award,
      title: "JEE Mains",
      score: "98.2%ile",
      description: "Demonstrated versatility in competitive exams",
    },
    {
      icon: Trophy,
      title: "Aptitude Test",
      score: "AIR - 5",
      description: "All India Rank 5 in national aptitude examination",
    },
  ];

  return (
    <section id="education" className="py-20 border-t">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-education-title">
          Education & Achievements
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A journey of academic excellence and dedication
        </p>

        <div className="mb-12">
          <Card className="p-8 text-center" data-testid="card-current-education">
            <div className="flex items-center justify-center gap-2 mb-3">
              <GraduationCap className="h-6 w-6 text-foreground" />
              <h3 className="text-2xl font-bold">Current</h3>
            </div>
            <p className="text-xl font-semibold mb-2">First Year MBBS</p>
            <p className="text-lg text-muted-foreground mb-1">
              Seth G. S. Medical College and KEM Hospital, Mumbai
            </p>
            <p className="text-sm text-muted-foreground">Started: September 22, 2025</p>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate transition-all"
              data-testid={`card-achievement-${index}`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent">
                  <achievement.icon className="h-6 w-6 text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{achievement.title}</h3>
                  <p className="text-xl font-bold text-foreground mb-2">{achievement.score}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
