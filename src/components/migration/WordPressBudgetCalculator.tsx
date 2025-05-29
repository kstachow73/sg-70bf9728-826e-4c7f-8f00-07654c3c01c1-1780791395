
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Calculator, DollarSign, TrendingUp, Download } from "lucide-react";

interface CostItem {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  required: boolean;
  description: string;
  category: "hosting" | "plugins" | "services" | "development";
}

export default function WordPressBudgetCalculator() {
  const [practiceSize, setPracticeSize] = useState([1]);
  const [yearlyBilling, setYearlyBilling] = useState(true);
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "hosting-siteground",
    "yoast-seo",
    "wordfence",
    "updraftplus",
    "wpforms",
    "amelia"
  ]);

  const costItems: CostItem[] = [
    // Hosting
    {
      name: "SiteGround Hosting",
      monthlyPrice: 20,
      yearlyPrice: 180,
      required: true,
      description: "WordPress optimized hosting with SSL, backups, and support",
      category: "hosting"
    },
    {
      name: "WP Engine Hosting",
      monthlyPrice: 25,
      yearlyPrice: 300,
      required: false,
      description: "Premium managed WordPress hosting with staging",
      category: "hosting"
    },
    {
      name: "Kinsta Hosting",
      monthlyPrice: 35,
      yearlyPrice: 420,
      required: false,
      description: "High-performance hosting on Google Cloud Platform",
      category: "hosting"
    },

    // Essential Plugins
    {
      name: "Yoast SEO Premium",
      monthlyPrice: 8,
      yearlyPrice: 99,
      required: false,
      description: "Advanced SEO optimization and content analysis",
      category: "plugins"
    },
    {
      name: "Wordfence Premium",
      monthlyPrice: 10,
      yearlyPrice: 119,
      required: false,
      description: "Advanced security scanning and firewall protection",
      category: "plugins"
    },
    {
      name: "UpdraftPlus Premium",
      monthlyPrice: 6,
      yearlyPrice: 70,
      required: false,
      description: "Automated backups with cloud storage options",
      category: "plugins"
    },
    {
      name: "WP Rocket",
      monthlyPrice: 5,
      yearlyPrice: 59,
      required: false,
      description: "Caching and performance optimization",
      category: "plugins"
    },
    {
      name: "WPForms Pro",
      monthlyPrice: 17,
      yearlyPrice: 199,
      required: false,
      description: "Advanced form builder with payment integration",
      category: "plugins"
    },
    {
      name: "Amelia Booking",
      monthlyPrice: 7,
      yearlyPrice: 89,
      required: false,
      description: "Appointment booking and scheduling system",
      category: "plugins"
    },

    // Professional Services
    {
      name: "Professional Migration",
      monthlyPrice: 0,
      yearlyPrice: 500,
      required: false,
      description: "One-time professional migration service",
      category: "services"
    },
    {
      name: "Custom Theme Development",
      monthlyPrice: 0,
      yearlyPrice: 1200,
      required: false,
      description: "Custom WordPress theme matching your current design",
      category: "development"
    },
    {
      name: "Monthly Maintenance",
      monthlyPrice: 75,
      yearlyPrice: 900,
      required: false,
      description: "Professional WordPress maintenance and updates",
      category: "services"
    },
    {
      name: "SSL Certificate",
      monthlyPrice: 0,
      yearlyPrice: 0,
      required: true,
      description: "Usually included with hosting",
      category: "hosting"
    }
  ];

  const toggleItem = (itemName: string) => {
    setSelectedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(item => item !== itemName)
        : [...prev, itemName]
    );
  };

  const getItemKey = (item: CostItem) => {
    return item.name.toLowerCase().replace(/\s+/g, '-');
  };

  const calculateTotal = () => {
    const selectedCosts = costItems.filter(item => 
      selectedItems.includes(getItemKey(item))
    );

    const monthlyTotal = selectedCosts.reduce((sum, item) => sum + item.monthlyPrice, 0);
    const yearlyTotal = selectedCosts.reduce((sum, item) => sum + item.yearlyPrice, 0);

    return {
      monthly: monthlyTotal,
      yearly: yearlyTotal,
      yearlySavings: (monthlyTotal * 12) - yearlyTotal
    };
  };

  const getCategoryTotal = (category: string) => {
    const categoryItems = costItems.filter(item => 
      item.category === category && selectedItems.includes(getItemKey(item))
    );
    
    return categoryItems.reduce((sum, item) => 
      sum + (yearlyBilling ? item.yearlyPrice : item.monthlyPrice * 12), 0
    );
  };

  const exportBudget = () => {
    const total = calculateTotal();
    const selectedCosts = costItems.filter(item => 
      selectedItems.includes(getItemKey(item))
    );

    const budgetData = {
      practiceSize: practiceSize[0],
      billingCycle: yearlyBilling ? "yearly" : "monthly",
      selectedItems: selectedCosts.map(item => ({
        name: item.name,
        category: item.category,
        cost: yearlyBilling ? item.yearlyPrice : item.monthlyPrice * 12,
        description: item.description
      })),
      totals: {
        yearlyTotal: total.yearly,
        monthlyEquivalent: total.monthly,
        yearlySavings: total.yearlySavings
      },
      exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(budgetData, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wordpress-migration-budget.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const total = calculateTotal();
  const categories = ["hosting", "plugins", "services", "development"];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Calculator className="w-8 h-8 text-green-600" />
                WordPress Migration Budget Calculator
              </CardTitle>
              <p className="text-gray-600 mt-2">
                Calculate the total cost of your WordPress migration and ongoing expenses
              </p>
            </div>
            <Button onClick={exportBudget} variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Budget
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Configuration */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Practice Size</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Solo Practice</span>
                  <span>Large Practice</span>
                </div>
                <Slider
                  value={practiceSize}
                  onValueChange={setPracticeSize}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="text-center">
                  <Badge variant="outline">
                    {practiceSize[0] === 1 ? "Solo Practitioner" :
                     practiceSize[0] === 2 ? "Small Practice (2-3 therapists)" :
                     practiceSize[0] === 3 ? "Medium Practice (4-6 therapists)" :
                     practiceSize[0] === 4 ? "Large Practice (7-10 therapists)" :
                     "Enterprise Practice (10+ therapists)"}
                  </Badge>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Billing Preference</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Annual Billing</p>
                  <p className="text-sm text-gray-600">Save up to 20% with yearly payments</p>
                </div>
                <Switch
                  checked={yearlyBilling}
                  onCheckedChange={setYearlyBilling}
                />
              </div>
              {yearlyBilling && total.yearlySavings > 0 && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    💰 You'll save <strong>${total.yearlySavings}</strong> per year with annual billing!
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Cost Breakdown */}
          <div className="space-y-6">
            {categories.map(category => {
              const categoryItems = costItems.filter(item => item.category === category);
              const categoryTotal = getCategoryTotal(category);
              
              return (
                <Card key={category}>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold text-gray-900 capitalize">
                        {category === "plugins" ? "WordPress Plugins" : 
                         category === "services" ? "Professional Services" :
                         category === "development" ? "Custom Development" :
                         "Web Hosting"}
                      </h3>
                      {categoryTotal > 0 && (
                        <Badge variant="default">
                          ${categoryTotal}/year
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {categoryItems.map(item => {
                        const itemKey = getItemKey(item);
                        const isSelected = selectedItems.includes(itemKey);
                        const displayPrice = yearlyBilling ? item.yearlyPrice : item.monthlyPrice * 12;
                        
                        return (
                          <div
                            key={itemKey}
                            className={`p-4 border rounded-lg cursor-pointer transition-all ${
                              isSelected ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"
                            } ${item.required ? "opacity-75" : ""}`}
                            onClick={() => !item.required && toggleItem(itemKey)}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-grow">
                                <div className="flex items-center gap-3 mb-2">
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    disabled={item.required}
                                    onChange={() => !item.required && toggleItem(itemKey)}
                                    className="w-4 h-4"
                                  />
                                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                                  {item.required && (
                                    <Badge variant="secondary" className="text-xs">Required</Badge>
                                  )}
                                </div>
                                <p className="text-sm text-gray-600 ml-7">{item.description}</p>
                              </div>
                              <div className="text-right ml-4">
                                <div className="font-semibold text-gray-900">
                                  {displayPrice === 0 ? "Free" : `$${displayPrice}/year`}
                                </div>
                                {!yearlyBilling && item.monthlyPrice > 0 && (
                                  <div className="text-sm text-gray-500">
                                    (${item.monthlyPrice}/month)
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Total Summary */}
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Total WordPress Migration Cost
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      ${total.yearly}
                    </div>
                    <div className="text-sm text-gray-600">Total First Year</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">
                      ${Math.round(total.yearly / 12)}
                    </div>
                    <div className="text-sm text-gray-600">Monthly Average</div>
                  </div>
                  
                  {total.yearlySavings > 0 && (
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-600">
                        ${total.yearlySavings}
                      </div>
                      <div className="text-sm text-gray-600">Annual Savings</div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  {categories.map(category => {
                    const categoryTotal = getCategoryTotal(category);
                    if (categoryTotal === 0) return null;
                    
                    return (
                      <div key={category} className="p-3 bg-white rounded-lg border">
                        <div className="font-medium text-gray-900 capitalize">
                          {category}
                        </div>
                        <div className="text-gray-600">${categoryTotal}/year</div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 p-4 bg-white rounded-lg border border-green-200">
                  <p className="text-sm text-gray-700">
                    <strong>💡 Budget Tip:</strong> Start with essential items and add premium features as your practice grows. 
                    Many plugins offer free versions that may be sufficient initially.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
