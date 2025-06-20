import React, { useState } from 'react';
import MermaidRenderer from './MermaidRenderer';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

// Sample diagrams
const samples = {
  flowchart: `flowchart TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> B
    C --> E[End]`,
  
  sequence: `sequenceDiagram
    participant User
    participant System
    User->>System: Request data
    System-->>User: Return data
    User->>System: Update data
    System-->>User: Confirm update`,
  
  classDiagram: `classDiagram
    class Animal {
      +String name
      +makeSound()
    }
    class Dog {
      +bark()
    }
    class Cat {
      +meow()
    }
    Animal <|-- Dog
    Animal <|-- Cat`,
  
  gantt: `gantt
    title Project Schedule
    dateFormat  YYYY-MM-DD
    section Planning
    Requirements gathering: 2023-01-01, 2023-01-15
    Design: 2023-01-16, 2023-01-31
    section Development
    Implementation: 2023-02-01, 2023-03-15
    Testing: 2023-03-16, 2023-03-31`,
  
  er: `erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    CUSTOMER {
      string name
      string email
    }
    ORDER {
      int id
      date created_at
    }
    LINE_ITEM {
      string product
      int quantity
      float price
    }`
};

const MermaidTest: React.FC = () => {
  const [activeTab, setActiveTab] = useState('flowchart');
  const [customChart, setCustomChart] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [renderKey, setRenderKey] = useState(0);
  
  const handleRender = () => {
    setError(null);
    if (!customChart.trim()) {
      setError('Please enter a Mermaid diagram');
      return;
    }
    
    // Force re-render by changing the key
    setRenderKey(prev => prev + 1);
  };
  
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Mermaid Diagram Renderer Test</h1>
      
      <Tabs defaultValue="samples" className="mb-8">
        <TabsList>
          <TabsTrigger value="samples">Sample Diagrams</TabsTrigger>
          <TabsTrigger value="custom">Custom Diagram</TabsTrigger>
        </TabsList>
        
        <TabsContent value="samples">
          <div className="mb-4">
            <TabsList className="mb-4">
              {Object.keys(samples).map((key) => (
                <TabsTrigger 
                  key={key}
                  value={key}
                  onClick={() => setActiveTab(key)}
                  className={activeTab === key ? 'bg-primary text-primary-foreground' : ''}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </TabsTrigger>
              ))}
            </TabsList>
            
            <div className="p-4 border rounded-lg">
              <h2 className="text-xl font-semibold mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Diagram
              </h2>
              <MermaidRenderer chart={samples[activeTab as keyof typeof samples]} />
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="custom">
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Custom Diagram</h2>
            <div className="mb-4">
              <textarea
                value={customChart}
                onChange={(e) => setCustomChart(e.target.value)}
                className="w-full h-64 p-4 border rounded-lg font-mono"
                placeholder="Enter your Mermaid diagram code here..."
              />
            </div>
            
            <div className="mb-4">
              <Button onClick={handleRender}>Render Diagram</Button>
              {error && (
                <p className="text-red-500 mt-2">{error}</p>
              )}
            </div>
            
            {customChart && !error && (
              <div className="p-4 border rounded-lg">
                <MermaidRenderer key={renderKey} chart={customChart} />
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MermaidTest; 