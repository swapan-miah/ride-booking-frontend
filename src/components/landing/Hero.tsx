import heroImage from "@/assets/New-York-City.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Shield, Star } from "lucide-react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-[95vh] flex items-center">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000" />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce-in animation-delay-200">
        <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full">
          <Star className="h-6 w-6 text-yellow-400" />
        </div>
      </div>
      <div className="absolute top-40 right-20 animate-bounce-in animation-delay-500">
        <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full">
          <Shield className="h-6 w-6 text-green-400" />
        </div>
      </div>
      <div className="absolute bottom-40 left-20 animate-bounce-in animation-delay-700">
        <div className="p-3 bg-white/10 backdrop-blur-sm rounded-full">
          <Clock className="h-6 w-6 text-blue-400" />
        </div>
      </div>

      <div className="relative z-10 container-width section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight">
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-fade-in-up">
                  Ride
                </span>
                <span className="block text-white animate-fade-in-up animation-delay-300">
                  Smart
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl animate-fade-in-up animation-delay-500">
                Experience the future of transportation. Book rides instantly, track in real-time, and travel with confidence.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start mb-16 animate-fade-in-up animation-delay-700">
                <Button
                  asChild
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-12 py-6 rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
                >
                  <Link to="/register" className="flex items-center space-x-3">
                    <span>Start Riding</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="text-lg px-12 py-6 rounded-full border-2 border-white/30 text-white bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 shadow-xl"
                >
                  <Link to="/features">How It Works</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">50K+</div>
                  <div className="text-sm text-white/80">Happy Riders</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">5K+</div>
                  <div className="text-sm text-white/80">Active Drivers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">4.9</div>
                  <div className="text-sm text-white/80">Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual Element */}
          <div className="hidden lg:flex justify-center items-center animate-slide-in-right">
            <div className="relative">
              {/* Phone Mockup */}
              <div className="bg-white rounded-3xl p-6 shadow-strong max-w-sm">
                <div className="bg-gradient-hero rounded-2xl p-6 text-white text-center">
                  <h3 className="text-xl font-semibold mb-4">Book Your Ride</h3>
                  <div className="space-y-3">
                    <div className="bg-white/20 rounded-lg p-3 text-left">
                      <div className="text-sm opacity-80">From</div>
                      <div className="font-medium">Current Location</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-3 text-left">
                      <div className="text-sm opacity-80">To</div>
                      <div className="font-medium">Downtown Office</div>
                    </div>
                    <Button className="w-full bg-secondary hover:bg-secondary-light text-secondary-foreground">
                      Find Rides
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-6 -right-6 bg-success text-success-foreground rounded-lg p-3 shadow-medium animate-bounce-in">
                <div className="text-sm font-medium">Driver Found!</div>
                <div className="text-xs opacity-80">Arriving in 3 mins</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
