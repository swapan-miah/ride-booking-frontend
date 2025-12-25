import testimonialsImage from "@/assets/New_York-City.jpg";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "রাহুল আহমেদ",
      role: "নিয়মিত যাত্রী",
      rating: 5,
      comment:
        "RideShare Pro আমার দৈনন্দিন যাতায়াতকে অনেক সহজ করে দিয়েছে। ড্রাইভাররা খুবই ভদ্র এবং গাড়িগুলো পরিষ্কার-পরিচ্ছন্ন।",
      avatar: "👩‍💼",
    },
    {
      name: "ফাতেমা খাতুন",
      role: "পেশাদার ড্রাইভার",
      rating: 5,
      comment:
        "ড্রাইভার হিসেবে এই প্ল্যাটফর্মে কাজ করে খুবই সন্তুষ্ট। ভালো আয় এবং নমনীয় কাজের সময়।",
      avatar: "👨‍🚗",
    },
    {
      name: "করিম উদ্দিন",
      role: "ব্যবসায়িক ভ্রমণকারী",
      rating: 5,
      comment:
        "অফিসের কাজে নিয়মিত ব্যবহার করি। সময়মতো পৌঁছানো এবং নিরাপদ যাত্রার জন্য এটি আমার প্রথম পছন্দ।",
      avatar: "👩‍💻",
    },
    {
      name: "সালমা বেগম",
      role: "দৈনিক যাত্রী",
      rating: 5,
      comment:
        "প্রতিদিন অফিস যাওয়ার জন্য ব্যবহার করি। দাম সাশ্রয়ী এবং সেবা অসাধারণ। জরুরি সুবিধাগুলো খুবই কাজের।",
      avatar: "👨‍💼",
    },
    {
      name: "তানভীর হাসান",
      role: "সাপ্তাহিক যাত্রী",
      rating: 5,
      comment:
        "সপ্তাহান্তে বন্ধুদের সাথে ঘুরতে যাওয়ার জন্য ব্যবহার করি। পেমেন্ট সিস্টেম খুবই সহজ এবং নিরাপদ।",
      avatar: "👩‍🎨",
    },
    {
      name: "নাসির আলী",
      role: "অভিজ্ঞ ড্রাইভার",
      rating: 5,
      comment:
        "২ বছর ধরে এই প্ল্যাটফর্মে কাজ করছি। সাপোর্ট টিম খুবই সহায়ক এবং নীতিমালা ন্যায্য।",
      avatar: "👨‍🦳",
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={testimonialsImage}
          alt="Happy customers using RideShare Pro"
          className="w-full h-full object-cover opacity-5"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"></div>
      </div>

      <div className="relative z-10 container-width">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-section-title">What Our Users Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our community of riders
            and drivers have to say about their RideShare Pro experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="card-elevated p-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="h-8 w-8 text-primary/20" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Comment */}
              <p className="text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.comment}"
              </p>

              {/* User Info */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-hero rounded-lg p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-8">Trusted by Thousands</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">50,000+</div>
              <div className="text-white/80">Happy Riders</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-white/80">Active Drivers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-white/80">Rides Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-white/80">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
