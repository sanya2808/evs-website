import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import InfoCard from "@/components/InfoCard";
import { Leaf, Droplets, Wind, TreePine, Lightbulb, Heart, Users, Target, Sparkles, Activity, Volume2, Mountain } from "lucide-react";
import EcoPledgeModal from "@/components/EcoPledgeModal";
const Home = () => {
  const navigate = useNavigate();
  const [isPledgeOpen, setIsPledgeOpen] = useState(false);
  const [treeCount, setTreeCount] = useState(0);
  const [waterSaved, setWaterSaved] = useState(0);
  useEffect(() => {
    const treeInterval = setInterval(() => {
      setTreeCount(prev => prev < 1247 ? prev + 23 : 1247);
    }, 50);
    const waterInterval = setInterval(() => {
      setWaterSaved(prev => prev < 8950 ? prev + 150 : 8950);
    }, 50);
    return () => {
      clearInterval(treeInterval);
      clearInterval(waterInterval);
    };
  }, []);
  const funFacts = ["One tree absorbs 48 lbs of CO₂ per year", "Recycling one aluminum can saves enough energy to run a TV for 3 hours", "A single drip per second wastes 2,700 gallons of water per year", "Paper bags require 4x more energy to produce than plastic ones"];
  const [currentFact, setCurrentFact] = useState(0);
  useEffect(() => {
    const factInterval = setInterval(() => {
      setCurrentFact(prev => (prev + 1) % funFacts.length);
    }, 5000);
    return () => clearInterval(factInterval);
  }, []);
  return <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 animate-float">🌿</div>
          <div className="absolute top-20 right-20 animate-float" style={{
          animationDelay: "1s"
        }}>
            🍃
          </div>
          <div className="absolute bottom-20 left-1/4 animate-float" style={{
          animationDelay: "2s"
        }}>
            🌱
          </div>
          <div className="absolute bottom-10 right-1/3 animate-float" style={{
          animationDelay: "1.5s"
        }}>
            🌾
          </div>
        </div>

        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="font-playfair font-bold text-center text-6xl md:text-[72px] leading-tight text-white animate-fade-in-up"> Change starts with one habit — yours.</h1>
            <p className="text-xl md:text-2xl leading-relaxed animate-in fade-in-50 slide-in-from-bottom-10 duration-700 delay-200">
              Every bottle you reuse, every light you turn off, every tree you plant makes Earth smile brighter.
            </p>
            <Button size="lg" onClick={() => navigate("/tips")} className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full 
                shadow-glow hover:scale-105 transition-all duration-300 animate-in fade-in-50 
                slide-in-from-bottom-10 duration-700 delay-300">
              Explore EcoSteps
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 space-y-20">
        {/* Introduction */}
        <section className="max-w-4xl mx-auto text-center space-y-6 animate-in fade-in-50 duration-700">
          <h2 className="text-4xl font-bold text-foreground">Small Actions, Big Change</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every day, we make choices that impact our planet. While individual actions might seem small, 
            together they create ripples of positive change. EcoSteps is here to guide you through simple, 
            practical habits that make a real difference for our environment.
          </p>
        </section>

        {/* Quote Box */}
        <section className="max-w-3xl mx-auto">
          <div className="bg-gradient-card p-8 rounded-2xl shadow-card hover:shadow-glow transition-all duration-300">
            <blockquote className="text-2xl font-semibold text-center text-foreground italic">
              "We don't need a handful of people doing zero waste perfectly. 
              We need millions of people doing it imperfectly."
            </blockquote>
            <p className="text-center text-muted-foreground mt-4">— Anne Marie Bonneau</p>
          </div>
        </section>

        {/* Why Go Green */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center text-foreground">Why Go Green?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <InfoCard icon={<Lightbulb className="w-12 h-12" />} title="Save Energy" description="Reducing energy consumption lowers carbon emissions and helps combat climate change while saving money on bills." />
            <InfoCard icon={<Droplets className="w-12 h-12" />} title="Conserve Water" description="Every drop counts. Water conservation protects this precious resource for future generations." />
            <InfoCard icon={<TreePine className="w-12 h-12" />} title="Protect Nature" description="Our actions directly impact ecosystems. Small changes help preserve biodiversity and natural habitats." />
          </div>
        </section>

        {/* Fun Facts */}
        <section className="max-w-3xl mx-auto">
          <div className="bg-leaf/10 border-2 border-leaf rounded-2xl p-8 hover:shadow-glow transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-leaf" />
              <h3 className="text-2xl font-bold text-foreground">Did You Know?</h3>
            </div>
            <p className="text-lg text-foreground transition-all duration-500">
              {funFacts[currentFact]}
            </p>
          </div>
        </section>

        {/* Pollution Types */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center text-foreground">Learn About Pollution</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <InfoCard icon={<Wind className="w-12 h-12" />} title="Air" description="Vehicle emissions and industrial smoke" onClick={() => navigate("/pollution")} />
            <InfoCard icon={<Droplets className="w-12 h-12" />} title="Water" description="Industrial waste contamination" onClick={() => navigate("/pollution")} />
            <InfoCard icon={<Mountain className="w-12 h-12" />} title="Soil" description="Plastic and chemical pollution" onClick={() => navigate("/pollution")} />
            <InfoCard icon={<Volume2 className="w-12 h-12" />} title="Noise" description="Urban sound pollution" onClick={() => navigate("/pollution")} />
          </div>
        </section>

        {/* Counter Section */}
        <section className="bg-gradient-hero text-white rounded-3xl p-12">
          <h2 className="text-4xl font-bold text-center mb-12">Our Collective Impact</h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto">
            <div className="text-center space-y-4">
              <TreePine className="w-16 h-16 mx-auto animate-bounce-slow" />
              <div className="text-5xl font-bold">{treeCount.toLocaleString()}</div>
              <div className="text-xl">Trees Planted</div>
            </div>
            <div className="text-center space-y-4">
              <Droplets className="w-16 h-16 mx-auto animate-bounce-slow" />
              <div className="text-5xl font-bold">{waterSaved.toLocaleString()}L</div>
              <div className="text-xl">Water Saved</div>
            </div>
          </div>
        </section>

        {/* Our Goals */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center text-foreground">Our Mission</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <InfoCard icon={<Lightbulb className="w-12 h-12" />} title="Awareness" description="Educate communities about environmental challenges and sustainable solutions." variant="gradient" />
            <InfoCard icon={<Activity className="w-12 h-12" />} title="Action" description="Empower individuals with practical steps they can take today." variant="gradient" />
            <InfoCard icon={<Target className="w-12 h-12" />} title="Change" description="Create lasting impact through collective small actions." variant="gradient" />
          </div>
        </section>

        {/* Eco Tip of the Day */}
        <section className="max-w-3xl mx-auto">
          <div className="bg-gradient-sky text-white rounded-2xl p-8 shadow-glow">
            <div className="flex items-center gap-3 mb-4">
              <Leaf className="w-8 h-8 animate-leaf-sway" />
              <h3 className="text-2xl font-bold">Eco-Tip of the Day</h3>
            </div>
            <p className="text-lg">
              Switch to LED bulbs! They use 75% less energy and last 25 times longer than traditional bulbs. 
              A simple swap that reduces both your carbon footprint and electricity bill.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-4xl font-bold text-center text-foreground">A Love Letter to Earth</h2>
          <div className="bg-gradient-card p-8 rounded-2xl shadow-card">
            <p className="text-lg leading-relaxed text-foreground italic">
              Dear Earth, you've given us everything — the air we breathe, the water we drink, 
              the beauty that fills our hearts. Every sunrise, every ocean wave, every rustling leaf 
              is your gift to us. Today, we promise to return that love through our actions, 
              no matter how small. Because we know that loving you means protecting you, 
              one conscious choice at a time. Thank you for being our home. 🌍💚
            </p>
          </div>
        </section>

        {/* Before-After Concept */}
        <section className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-8">The Power of Change</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-destructive/20 border-2 border-destructive/50 rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-destructive">Without Action</h3>
              <ul className="space-y-2 text-foreground">
                <li>🏭 Rising air pollution</li>
                <li>🌡️ Increasing global temperatures</li>
                <li>🌊 Ocean plastic crisis</li>
                <li>🌳 Deforestation continues</li>
                <li>💧 Water scarcity worsens</li>
              </ul>
            </div>
            <div className="bg-primary/20 border-2 border-primary rounded-2xl p-8 space-y-4">
              <h3 className="text-2xl font-bold text-primary">With Your Help</h3>
              <ul className="space-y-2 text-foreground">
                <li>🌱 Cleaner air quality</li>
                <li>❄️ Slowing climate change</li>
                <li>♻️ Reduced plastic waste</li>
                <li>🌲 Thriving forests</li>
                <li>💦 Preserved water resources</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="space-y-8">
          <h2 className="text-4xl font-bold text-center text-foreground">Community Voices</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
            name: "Sarah M.",
            text: "Started with just one reusable bag. Now my whole family is eco-conscious!"
          }, {
            name: "Raj K.",
            text: "Turning off lights became a habit. My electricity bill dropped by 30%!"
          }, {
            name: "Emma L.",
            text: "Planted 5 trees this year. Watching them grow fills my heart with hope."
          }].map(testimonial => <div key={testimonial.name} className="bg-card p-6 rounded-2xl shadow-card hover:shadow-hover transition-all duration-300">
                <p className="text-foreground italic mb-4">"{testimonial.text}"</p>
                <p className="text-primary font-semibold">— {testimonial.name}</p>
              </div>)}
          </div>
        </section>

        {/* Eco Progress Tracker */}
        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl font-bold text-center text-foreground">Your Eco Impact</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Community Engagement</span>
                <span className="text-primary font-bold">87%</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-eco w-[87%] transition-all duration-1000"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Pledge Completion</span>
                <span className="text-primary font-bold">72%</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-gradient-eco w-[72%] transition-all duration-1000"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Eco Pledge CTA */}
        <section className="max-w-4xl mx-auto text-center space-y-6">
          <div className="bg-gradient-hero text-white rounded-3xl p-12 shadow-glow">
            <Heart className="w-16 h-16 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-4">Take the Eco Pledge</h2>
            <p className="text-xl mb-8">
              Join thousands of changemakers committed to protecting our planet. 
              Make your promise today!
            </p>
            <Button size="lg" onClick={() => setIsPledgeOpen(true)} className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full 
                hover:scale-105 transition-all duration-300">
              Make Your Pledge
            </Button>
          </div>
        </section>
      </div>

      <EcoPledgeModal isOpen={isPledgeOpen} onClose={() => setIsPledgeOpen(false)} />
    </div>;
};
export default Home;