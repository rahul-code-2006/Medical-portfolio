import { Card } from "@/components/ui/card";
import { Music, Dumbbell, Brain, Target, Trophy } from "lucide-react";

export default function About() {
  const interests = [
    { icon: Music, label: "Singing", color: "text-foreground" },
    { icon: Trophy, label: "Badminton", color: "text-foreground" },
    { icon: Dumbbell, label: "Fitness", color: "text-foreground" },
    { icon: Brain, label: "Psychology", color: "text-foreground" },
  ];

  return (
    <section id="about" className="py-20 border-t">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" data-testid="text-about-title">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div data-testid="text-about-story">
              <p className="text-base leading-relaxed text-foreground mb-4">
                From the coastal town of Alibag, I've experienced life across rural, semi-urban, and urban landscapes. This diverse upbringing has shaped my perspective and deepened my passion for connecting with people from all walks of life.
              </p>
              <p className="text-base leading-relaxed text-foreground mb-4">
                What draws me to medicine is its unique blend of logical reasoning and critical thinking. To me, medicine is like solving a detective mystery—carefully observing clues, analyzing symptoms, and piecing together the puzzle to reach the right diagnosis and treatment. This intellectual challenge excites me every day.
              </p>
              <p className="text-base leading-relaxed text-foreground">
                My goal is simple yet profound: to become a good doctor who makes a meaningful difference in patients' lives through compassionate care and evidence-based practice.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6" data-testid="card-interests">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Interests
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {interests.map((interest) => (
                  <div
                    key={interest.label}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg hover-elevate"
                    data-testid={`interest-${interest.label.toLowerCase()}`}
                  >
                    <interest.icon className={`h-6 w-6 ${interest.color}`} />
                    <span className="text-sm font-medium text-center">{interest.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6" data-testid="card-focus">
              <h3 className="text-lg font-semibold mb-3">Medical Focus</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-foreground" />
                  <span className="text-sm">Neurology</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-foreground" />
                  <span className="text-sm">Psychology</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
