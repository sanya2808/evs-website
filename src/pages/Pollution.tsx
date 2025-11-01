import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wind, Droplets, Mountain, Volume2, ChevronDown } from "lucide-react";

interface PollutionInfo {
  cause: string;
  effect: string;
  solution: string;
  fact: string;
  action: string;
}

interface PollutionType {
  id: string;
  icon: any;
  title: string;
  color: string;
  info: PollutionInfo[];
}

const pollutionData: PollutionType[] = [
  {
    id: "air",
    icon: Wind,
    title: "Air Pollution",
    color: "sky",
    info: [
      {
        cause: "Vehicle emissions and exhaust",
        effect: "Respiratory diseases and asthma",
        solution: "Use public transport and carpool",
        fact: "Delhi's AQI during winters crosses 400 (hazardous level)!",
        action: "Switch to electric vehicles when possible",
      },
      {
        cause: "Industrial smoke and factories",
        effect: "Climate change and global warming",
        solution: "Support clean energy initiatives",
        fact: "Air pollution causes 7 million premature deaths annually",
        action: "Join Tree Plantation Drive",
      },
      {
        cause: "Burning of fossil fuels",
        effect: "Acid rain damaging crops",
        solution: "Reduce energy consumption at home",
        fact: "One tree can remove 10 lbs of air pollutants per year",
        action: "Install solar panels",
      },
      {
        cause: "Construction dust and debris",
        effect: "Reduced visibility and smog",
        solution: "Support green building practices",
        fact: "Indoor air can be 5x more polluted than outdoor air",
        action: "Use air purifiers with HEPA filters",
      },
      {
        cause: "Agricultural burning",
        effect: "Particulate matter in lungs",
        solution: "Promote crop residue management",
        fact: "Stubble burning contributes 40% of Delhi's winter pollution",
        action: "Support farmers with alternatives",
      },
    ],
  },
  {
    id: "water",
    icon: Droplets,
    title: "Water Pollution",
    color: "ocean",
    info: [
      {
        cause: "Industrial waste discharge",
        effect: "Contaminated drinking water",
        solution: "Use natural cleaning products",
        fact: "80% of wastewater goes untreated globally",
        action: "Report illegal dumping to authorities",
      },
      {
        cause: "Plastic bottles and bags",
        effect: "Marine life deaths",
        solution: "Carry reusable bottles and bags",
        fact: "8 million tons of plastic enter oceans yearly",
        action: "Adopt a Pond cleanup initiative",
      },
      {
        cause: "Agricultural runoff",
        effect: "Algae blooms killing fish",
        solution: "Support organic farming",
        fact: "Fertilizers create dead zones in oceans",
        action: "Buy organic produce",
      },
      {
        cause: "Oil spills from ships",
        effect: "Destruction of coastal ecosystems",
        solution: "Support stricter shipping regulations",
        fact: "The Deepwater Horizon spill released 4.9 million barrels",
        action: "Volunteer for beach cleanups",
      },
      {
        cause: "Sewage and human waste",
        effect: "Spread of waterborne diseases",
        solution: "Ensure proper sewage treatment",
        fact: "2.3 billion people lack basic sanitation",
        action: "Support water treatment projects",
      },
    ],
  },
  {
    id: "soil",
    icon: Mountain,
    title: "Soil Pollution",
    color: "earth",
    info: [
      {
        cause: "Plastic waste accumulation",
        effect: "Loss of soil fertility",
        solution: "Use biodegradable materials",
        fact: "One plastic bag takes 1000 years to decompose!",
        action: "Switch to paper or cloth bags",
      },
      {
        cause: "Chemical fertilizers overuse",
        effect: "Poor crop yield and toxins",
        solution: "Use organic compost",
        fact: "50% of agricultural land is degraded worldwide",
        action: "Go Organic - start composting",
      },
      {
        cause: "Industrial chemical dumping",
        effect: "Groundwater contamination",
        solution: "Support eco-friendly industries",
        fact: "Love Canal disaster affected 800 families",
        action: "Advocate for stricter waste laws",
      },
      {
        cause: "Mining and excavation",
        effect: "Erosion and landslides",
        solution: "Support sustainable mining",
        fact: "Mining removes 57 billion tons of soil annually",
        action: "Plant trees on degraded land",
      },
      {
        cause: "Improper waste disposal",
        effect: "Toxic substances leaching",
        solution: "Segregate waste properly",
        fact: "E-waste contains lead, mercury, and cadmium",
        action: "Recycle electronics at designated centers",
      },
    ],
  },
  {
    id: "noise",
    icon: Volume2,
    title: "Noise Pollution",
    color: "destructive",
    info: [
      {
        cause: "Vehicle horns and traffic",
        effect: "Stress and anxiety",
        solution: "Use horns only when necessary",
        fact: "Sound above 85dB can harm hearing",
        action: "Support car-free zones",
      },
      {
        cause: "Loudspeakers and events",
        effect: "Sleep disturbance",
        solution: "Promote silence zones near hospitals",
        fact: "Chronic noise exposure raises heart disease risk by 20%",
        action: "Celebrate festivals peacefully",
      },
      {
        cause: "Construction machinery",
        effect: "Hearing loss over time",
        solution: "Schedule noisy work during day hours",
        fact: "Prolonged 100dB exposure can cause permanent damage",
        action: "Use noise barriers at construction sites",
      },
      {
        cause: "Fireworks and crackers",
        effect: "Wildlife distress",
        solution: "Choose silent or green fireworks",
        fact: "Fireworks reach 140-150dB (pain threshold)",
        action: "Celebrate with lights instead of sounds",
      },
      {
        cause: "Industrial operations",
        effect: "Decreased productivity",
        solution: "Implement soundproofing",
        fact: "Office noise reduces productivity by 66%",
        action: "Support noise control regulations",
      },
    ],
  },
];

const Pollution = () => {
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: number | null }>({});

  const toggleItem = (typeId: string, index: number) => {
    setExpandedItems((prev) => ({
      ...prev,
      [typeId]: prev[typeId] === index ? null : index,
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-in fade-in-50 duration-700">
            Let's Heal What We've Hurt 🌍
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-in fade-in-50 duration-700 delay-200">
            Understand the causes and effects of pollution — and learn how to fight back. 
            Click on any card to see the full story: Cause → Effect → Solution → Fact → Action.
          </p>
        </div>
      </section>

      {/* Pollution Types */}
      <div className="container mx-auto px-4 py-16 space-y-16">
        {pollutionData.map((type, typeIndex) => (
          <section
            key={type.id}
            className="space-y-6 animate-in fade-in-50 duration-700"
            style={{ animationDelay: `${typeIndex * 100}ms` }}
          >
            <div className="flex items-center gap-4 mb-8">
              <type.icon className={`w-12 h-12 text-${type.color}`} />
              <h2 className="text-4xl font-bold text-foreground">{type.title}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {type.info.map((item, index) => {
                const isExpanded = expandedItems[type.id] === index;
                const itemKey = `${type.id}-${index}`;

                return (
                  <Card
                    key={itemKey}
                    className={`p-6 shadow-card hover:shadow-hover transition-all duration-300 cursor-pointer
                      ${isExpanded ? "ring-2 ring-primary lg:col-span-2" : "hover:scale-105"}`}
                    onClick={() => toggleItem(type.id, index)}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded">
                              CAUSE
                            </span>
                          </div>
                          <h3 className="font-semibold text-foreground text-lg">{item.cause}</h3>
                        </div>
                        <ChevronDown
                          className={`w-6 h-6 text-primary transition-transform duration-300 flex-shrink-0 ml-2
                            ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </div>

                      {isExpanded && (
                        <div className="space-y-4 animate-in fade-in-50 duration-300">
                          <div className="border-t border-border pt-4">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-semibold px-2 py-1 bg-destructive/10 text-destructive rounded">
                                EFFECT
                              </span>
                            </div>
                            <p className="text-foreground">{item.effect}</p>
                          </div>

                          <div className="border-t border-border pt-4">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-semibold px-2 py-1 bg-leaf/10 text-leaf rounded">
                                SOLUTION
                              </span>
                            </div>
                            <p className="text-foreground">{item.solution}</p>
                          </div>

                          <div className="border-t border-border pt-4">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-semibold px-2 py-1 bg-sky/10 text-sky rounded">
                                FUN FACT
                              </span>
                            </div>
                            <p className="text-foreground italic">{item.fact}</p>
                          </div>

                          <div className="border-t border-border pt-4">
                            <Button
                              className="w-full bg-gradient-eco hover:opacity-90 transition-opacity"
                            >
                              {item.action}
                            </Button>
                          </div>
                        </div>
                      )}

                      {!isExpanded && (
                        <p className="text-sm text-muted-foreground">
                          Click to see effects, solutions, and take action →
                        </p>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        ))}

        {/* Call to Action */}
        <section className="max-w-4xl mx-auto bg-gradient-hero text-white rounded-3xl p-12 text-center shadow-glow mt-20">
          <h2 className="text-3xl font-bold mb-4">Knowledge is the First Step</h2>
          <p className="text-lg mb-6">
            Now that you understand the problems, you have the power to be part of the solution. 
            Every action you take, no matter how small, contributes to healing our planet.
          </p>
          <div className="grid md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl mb-2">🌬️</div>
              <div className="font-semibold">Breathe Clean</div>
            </div>
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl mb-2">💧</div>
              <div className="font-semibold">Drink Pure</div>
            </div>
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl mb-2">🌱</div>
              <div className="font-semibold">Grow Green</div>
            </div>
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl mb-2">🤫</div>
              <div className="font-semibold">Live Peacefully</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Pollution;
