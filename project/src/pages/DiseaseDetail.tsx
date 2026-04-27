import React from 'react';
import { useParams } from 'react-router-dom';

const diseaseData = {
  'common-cold': {
    name: 'Common Cold',
    description: 'The common cold is a viral infection of your nose and throat (upper respiratory tract). It\'s usually harmless, although it might not feel that way.',
    symptoms: [
      'Runny or stuffy nose',
      'Sore throat',
      'Cough',
      'Congestion',
      'Slight body aches',
      'Mild headache',
      'Sneezing',
      'Low-grade fever',
      'Generally feeling unwell'
    ],
    causes: [
      'Rhinoviruses',
      'Coronaviruses',
      'Respiratory syncytial virus',
      'Other viruses'
    ],
    prevention: [
      'Wash your hands frequently',
      'Avoid touching your face',
      'Stay away from sick people',
      'Get enough sleep',
      'Eat a healthy diet',
      'Keep stress in check'
    ],
    treatment: [
      'Rest and sleep',
      'Stay hydrated',
      'Use over-the-counter medications for symptoms',
      'Gargle with salt water',
      'Use a humidifier'
    ]
  }
  // More disease data will be added here
};

const DiseaseDetail = () => {
  const { id } = useParams();
  const disease = diseaseData[id as keyof typeof diseaseData];

  if (!disease) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Disease not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{disease.name}</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Overview</h2>
            <p className="text-gray-700">{disease.description}</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Symptoms</h2>
            <ul className="list-disc list-inside space-y-2">
              {disease.symptoms.map(symptom => (
                <li key={symptom} className="text-gray-700">{symptom}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Causes</h2>
            <ul className="list-disc list-inside space-y-2">
              {disease.causes.map(cause => (
                <li key={cause} className="text-gray-700">{cause}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Prevention</h2>
            <ul className="list-disc list-inside space-y-2">
              {disease.prevention.map(item => (
                <li key={item} className="text-gray-700">{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Treatment</h2>
            <ul className="list-disc list-inside space-y-2">
              {disease.treatment.map(item => (
                <li key={item} className="text-gray-700">{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default DiseaseDetail;