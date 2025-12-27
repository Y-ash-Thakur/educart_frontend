import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  image: string;
  category: string;
}

export function CourseCard({
  id,
  title,
  description,
  instructor,
  duration,
  students,
  rating,
  image,
  category,
}: CourseCardProps) {
  return (
    <Card variant="interactive" className="overflow-hidden">
      <div className="aspect-video relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-md">
          {category}
        </span>
      </div>
      <CardContent className="p-5">
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>
        <p className="text-sm font-medium text-primary mb-4">By {instructor}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            {students}
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-accent text-accent" />
            {rating}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-5 pt-0">
        <Button className="w-full" asChild>
          <Link to={`/courses/${id}`}>View Course</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
