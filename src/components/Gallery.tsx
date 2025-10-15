import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import collegeImg from "@assets/stock_images/medical_college_camp_1eae02cd.jpg";
import studyImg from "@assets/stock_images/medical_students_stu_c24bb04a.jpg";
import booksImg from "@assets/stock_images/medical_education_an_1b71d19b.jpg";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const images = [
    { src: collegeImg, alt: "Medical College Campus", category: "College Life" },
    { src: studyImg, alt: "Study Sessions", category: "Academic" },
    { src: booksImg, alt: "Medical Books and Resources", category: "Learning" },
  ];

  return (
    <section id="gallery" className="py-20 border-t">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center" data-testid="text-gallery-title">
          Gallery
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Moments from my medical journey
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border hover-elevate cursor-pointer"
              onClick={() => setSelectedImage(image)}
              data-testid={`gallery-image-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-medium">{image.alt}</p>
                  <p className="text-white/80 text-sm">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="lightbox-overlay"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20"
            onClick={() => setSelectedImage(null)}
            data-testid="button-close-lightbox"
          >
            <X className="h-6 w-6" />
          </Button>
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            data-testid="lightbox-image"
          />
        </div>
      )}
    </section>
  );
}
