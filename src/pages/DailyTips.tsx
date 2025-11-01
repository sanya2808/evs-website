import ExpandableCard from "@/components/ExpandableCard";
import {
  Lightbulb,
  ShoppingBag,
  Bus,
  Droplets,
  FileText,
  TreePine,
  Sparkles,
  Recycle,
  Home,
  Trash2,
  Shirt,
  Leaf,
  Sun,
  Flame,
  Users,
  Printer,
  Zap,
  Footprints,
  Gift,
  MessageCircle,
} from "lucide-react";

const tips = [
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Turn off lights when not in use",
    preview: "Save energy and reduce your carbon footprint",
    content: "Make it a habit to switch off lights every time you leave a room. This simple action can reduce your electricity consumption by up to 20% and significantly lower your carbon footprint over time.",
  },
  {
    icon: <ShoppingBag className="w-6 h-6" />,
    title: "Carry a cloth bag instead of plastic",
    preview: "Reduce plastic waste with reusable alternatives",
    content: "Keep reusable cloth bags in your car or by the door. A single cloth bag can replace hundreds of plastic bags over its lifetime, helping reduce the 5 trillion plastic bags used worldwide each year.",
  },
  {
    icon: <Bus className="w-6 h-6" />,
    title: "Use public transport or carpool",
    preview: "Cut emissions and save money",
    content: "Taking public transport or carpooling just twice a week can reduce your carbon emissions by 1,600 pounds per year. Plus, you'll save on fuel costs and reduce traffic congestion.",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Refill your water bottle",
    preview: "Stop buying single-use plastic bottles",
    content: "Using a reusable water bottle can save an average of 156 plastic bottles per person annually. It's healthier, saves money, and dramatically reduces plastic waste in our oceans.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Reuse paper and notebooks",
    preview: "Maximize paper usage before recycling",
    content: "Use both sides of paper, turn old notebooks into scratch pads, and only recycle when fully used. The average office worker uses 10,000 sheets of paper per year — let's reduce that number!",
  },
  {
    icon: <TreePine className="w-6 h-6" />,
    title: "Plant one sapling every month",
    preview: "Contribute to reforestation efforts",
    content: "A single tree can absorb up to 48 pounds of CO2 per year. Planting just one tree per month means 12 trees annually — that's 576 pounds of CO2 absorbed! Watch your personal forest grow.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Use eco-friendly cleaning products",
    preview: "Protect your health and the environment",
    content: "Switch to biodegradable, non-toxic cleaning products or make your own with vinegar, baking soda, and lemon. This reduces harmful chemicals in waterways and improves indoor air quality.",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Save water while brushing teeth",
    preview: "Turn off the tap to conserve water",
    content: "Leaving the tap running while brushing wastes up to 4 gallons of water each time. Simply turning it off can save over 200 gallons per month for a family of four!",
  },
  {
    icon: <Trash2 className="w-6 h-6" />,
    title: "Don't litter public spaces",
    preview: "Keep our shared spaces clean",
    content: "Always dispose of waste properly and carry a small bag for trash when needed. Litter harms wildlife, pollutes waterways, and takes years to decompose. Be part of the solution, not the pollution.",
  },
  {
    icon: <Recycle className="w-6 h-6" />,
    title: "Recycle electronic waste properly",
    preview: "Prevent toxic materials from polluting the environment",
    content: "E-waste contains toxic materials that can leach into soil and water. Always take old electronics to designated recycling centers. Many stores offer free take-back programs for old devices.",
  },
  {
    icon: <Shirt className="w-6 h-6" />,
    title: "Avoid fast fashion — reuse clothes",
    preview: "Reduce textile waste and water consumption",
    content: "The fashion industry is the second-largest polluter globally. Buy quality over quantity, repair when possible, and donate unwanted clothes. Thrift shopping is trendy and eco-friendly!",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Make compost at home",
    preview: "Turn food waste into nutrient-rich soil",
    content: "About 30% of household waste is compostable. Start a compost bin for fruit peels, vegetable scraps, and yard waste. You'll create free fertilizer and reduce methane emissions from landfills.",
  },
  {
    icon: <Sun className="w-6 h-6" />,
    title: "Use solar lamps or LED bulbs",
    preview: "Switch to energy-efficient lighting",
    content: "LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs. Solar lamps are perfect for outdoor spaces. One household switching to LEDs can save 1,000 pounds of CO2 annually.",
  },
  {
    icon: <Flame className="w-6 h-6" />,
    title: "Don't burn leaves or garbage",
    preview: "Prevent air pollution and health hazards",
    content: "Burning waste releases toxic chemicals and particulate matter into the air, causing respiratory problems. Compost leaves instead or use municipal collection services for safe disposal.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Support local farmers and eco brands",
    preview: "Reduce food miles and support sustainability",
    content: "Buying local reduces transportation emissions and supports your community. Look for eco-certified brands that prioritize sustainable practices. Your purchasing power can drive positive change.",
  },
  {
    icon: <Printer className="w-6 h-6" />,
    title: "Use both sides of paper when printing",
    preview: "Cut paper usage in half instantly",
    content: "Enable duplex printing on your devices and only print when absolutely necessary. This simple setting can reduce your paper use by 50%, saving trees and money.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Reduce screen brightness to save energy",
    preview: "Lower power consumption of devices",
    content: "Reducing screen brightness by 50% can extend battery life by 30% and reduce energy consumption. Your eyes will thank you too, especially in the evening!",
  },
  {
    icon: <Footprints className="w-6 h-6" />,
    title: "Walk short distances",
    preview: "Get exercise while reducing emissions",
    content: "For trips under 1 mile, walking is faster than driving when you account for parking. You'll burn calories, reduce emissions, save money, and notice details you'd miss in a car.",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Donate old items instead of throwing away",
    preview: "Extend product life and help others",
    content: "Your unwanted items could be treasures for someone else. Donate clothes, books, furniture, and electronics to charities. It reduces landfill waste and supports those in need.",
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Spread awareness — talk about it!",
    preview: "Your voice can inspire change",
    content: "Share your eco-journey on social media, talk to friends and family, and lead by example. When people see your positive changes, they're more likely to follow. Change is contagious!",
  },
];

const DailyTips = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-eco text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-in fade-in-50 duration-700">
            Tiny Steps, Big Difference 🌱
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-in fade-in-50 duration-700 delay-200">
            Practical tips you can follow every day to protect the planet. 
            Click on any card to learn more!
          </p>
        </div>
      </section>

      {/* Tips Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="animate-in fade-in-50 duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ExpandableCard
                icon={tip.icon}
                title={tip.title}
                preview={tip.preview}
                content={tip.content}
                className="h-full"
              />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 max-w-4xl mx-auto bg-gradient-hero text-white rounded-3xl p-12 text-center shadow-glow">
          <h2 className="text-3xl font-bold mb-4">Start Today, Not Tomorrow</h2>
          <p className="text-lg mb-6">
            Pick just one tip from above and commit to it for the next week. 
            Small habits create lasting change. Which tip will you start with?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">
              💧 Every drop counts
            </div>
            <div className="bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">
              🌳 Every tree matters
            </div>
            <div className="bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">
              ♻️ Every action helps
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyTips;
