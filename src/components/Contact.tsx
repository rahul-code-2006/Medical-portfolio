import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-20 border-t">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-contact-title">
          Get In Touch
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Feel free to reach out and connect
        </p>

        <div className="max-w-2xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="https://instagram.com/rahul_m2211"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              data-testid="link-instagram"
            >
              <Button
                variant="outline"
                className="w-full h-auto py-6 flex flex-col gap-3 hover-elevate"
              >
                <SiInstagram className="h-8 w-8" />
                <div className="text-center">
                  <div className="font-semibold">Instagram</div>
                  <div className="text-sm text-muted-foreground">@rahul_m2211</div>
                </div>
              </Button>
            </a>

            <a
              href="mailto:rahulmhatre2211@gmail.com"
              className="block"
              data-testid="link-email"
            >
              <Button
                variant="outline"
                className="w-full h-auto py-6 flex flex-col gap-3 hover-elevate"
              >
                <Mail className="h-8 w-8" />
                <div className="text-center">
                  <div className="font-semibold">Email</div>
                  <div className="text-sm text-muted-foreground">rahulmhatre2211@gmail.com</div>
                </div>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
