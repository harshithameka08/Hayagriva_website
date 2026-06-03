import React, { useState } from 'react';
import { Home, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './CostEstimator.css';

const propertyTypes = [
  {
    id: '1bhk',
    title: '1 BHK Apartment',
    desc: 'Compact spaces requiring high modularity'
  },
  {
    id: '2bhk',
    title: '2 BHK Apartment',
    desc: 'Balanced designs suited for urban families'
  },
  {
    id: '3bhk',
    title: '3 BHK Apartment',
    desc: 'Generous multi-room layouts and customization'
  },
  {
    id: '4bhk',
    title: '4 BHK+ / Duplex',
    desc: 'Spacious high-end layout spread across floors'
  },
  {
    id: 'villa',
    title: 'Luxury Villa / Manor',
    desc: 'Architectural statements and massive custom millwork'
  },
  {
    id: 'commercial',
    title: 'Commercial / Lounge',
    desc: 'High-concept customer or staff spatial configurations'
  }
];

const steps = [
  { id: 1, name: 'PROPERTY' },
  { id: 2, name: 'SPACES' },
  { id: 3, name: 'BUDGET' },
  { id: 4, name: 'VIBE' }
];

const CostEstimator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedType, setSelectedType] = useState('2bhk');
  const [selectedSpace, setSelectedSpace] = useState('full');
  const [selectedBudget, setSelectedBudget] = useState('premium');
  const [selectedVibe, setSelectedVibe] = useState('modern');

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const renderStepContent = () => {
    switch(currentStep) {
      case 1:
        return (
          <>
            <h3 className="estimator-body-title">
              <Home size={20} className="estimator-icon" /> Select Property Architecture
            </h3>
            <div className="property-grid">
              {propertyTypes.map((type) => (
                <div 
                  key={type.id} 
                  className={`property-card ${selectedType === type.id ? 'selected' : ''}`}
                  onClick={() => setSelectedType(type.id)}
                >
                  {selectedType === type.id && <div className="selected-dot"></div>}
                  <h4>{type.title}</h4>
                  <p>{type.desc}</p>
                </div>
              ))}
            </div>
          </>
        );
      case 2:
        return (
          <>
            <h3 className="estimator-body-title">
              <Home size={20} className="estimator-icon" /> Select Scope of Work
            </h3>
            <div className="property-grid">
              {['Full Home Interiors', 'Kitchen & Wardrobes Only', 'Living Room & Kitchen', 'Renovation (Specific Rooms)'].map((space, idx) => (
                <div 
                  key={idx} 
                  className={`property-card ${selectedSpace === space ? 'selected' : ''}`}
                  onClick={() => setSelectedSpace(space)}
                >
                  {selectedSpace === space && <div className="selected-dot"></div>}
                  <h4>{space}</h4>
                  <p>Customize the areas you want to prioritize.</p>
                </div>
              ))}
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h3 className="estimator-body-title">
              <Home size={20} className="estimator-icon" /> Select Budget Range
            </h3>
            <div className="property-grid">
              {[
                {id: 'essential', title: 'Essential', desc: 'Cost-effective materials, standard finishes.'},
                {id: 'premium', title: 'Premium', desc: 'High-quality finishes, branded fixtures.'},
                {id: 'luxury', title: 'Luxury', desc: 'Imported materials, bespoke furniture.'},
                {id: 'ultra', title: 'Ultra-Luxury', desc: 'Uncompromised luxury, smart home integration.'}
              ].map((budget) => (
                <div 
                  key={budget.id} 
                  className={`property-card ${selectedBudget === budget.id ? 'selected' : ''}`}
                  onClick={() => setSelectedBudget(budget.id)}
                >
                  {selectedBudget === budget.id && <div className="selected-dot"></div>}
                  <h4>{budget.title}</h4>
                  <p>{budget.desc}</p>
                </div>
              ))}
            </div>
          </>
        );
      case 4:
        return (
          <>
            <h3 className="estimator-body-title">
              <Home size={20} className="estimator-icon" /> Select Design Vibe
            </h3>
            <div className="property-grid">
              {[
                {id: 'modern', title: 'Modern Minimalist', desc: 'Clean lines, neutral colors, uncluttered spaces.'},
                {id: 'classic', title: 'Classic Contemporary', desc: 'Elegant, timeless, warm wood tones.'},
                {id: 'industrial', title: 'Industrial Edge', desc: 'Exposed textures, metal accents, moody lighting.'},
                {id: 'bohemian', title: 'Eclectic Bohemian', desc: 'Vibrant colors, natural textures, artistic flair.'}
              ].map((vibe) => (
                <div 
                  key={vibe.id} 
                  className={`property-card ${selectedVibe === vibe.id ? 'selected' : ''}`}
                  onClick={() => setSelectedVibe(vibe.id)}
                >
                  {selectedVibe === vibe.id && <div className="selected-dot"></div>}
                  <h4>{vibe.title}</h4>
                  <p>{vibe.desc}</p>
                </div>
              ))}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <section className="cost-estimator-section">
      <div className="container">
        
        <div className="section-header text-center">
          <span className="section-tag" style={{ color: '#d9774a' }}>INTERACTIVE TOOL</span>
          <h2 className="section-title" style={{ fontWeight: '400', fontSize: '2.5rem' }}>Custom space cost estimates</h2>
          <p className="section-subtitle mx-auto" style={{ maxWidth: '700px', fontSize: '1rem', color: '#888' }}>
            Configure your property parameters to generate a realistic, tailored pricing matrix compiled dynamically using our updated local material indices.
          </p>
        </div>

        <motion.div 
          className="estimator-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {/* Stepper */}
          <div className="estimator-stepper">
            {steps.map((step) => (
              <div 
                key={step.id} 
                className={`estimator-step ${step.id === currentStep ? 'active' : ''}`}
                onClick={() => setCurrentStep(step.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="step-circle">{step.id}</div>
                <span className="step-label">{step.name}</span>
              </div>
            ))}
          </div>

          {/* Body */}
          <div className="estimator-body">
            {renderStepContent()}
          </div>

          {/* Footer */}
          <div className="estimator-footer">
            <button 
              className="btn-back" 
              onClick={handleBack}
              style={{ visibility: currentStep === 1 ? 'hidden' : 'visible' }}
            >
              <ChevronLeft size={16} /> BACK
            </button>
            
            {currentStep < 4 ? (
              <button className="btn-continue" onClick={handleNext}>
                CONTINUE <ChevronRight size={16} />
              </button>
            ) : (
              <button className="btn-continue" onClick={() => alert("Estimator complete! We will contact you soon.")}>
                GET ESTIMATE <ChevronRight size={16} />
              </button>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CostEstimator;
