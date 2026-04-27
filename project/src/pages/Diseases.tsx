import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const diseases = [
  {
    id: 'common-cold',
    name: 'Common Cold',
    shortDescription: 'A viral infection of the upper respiratory tract',
    symptoms: ['Runny nose', 'Sore throat', 'Cough', 'Congestion', 'Mild body aches'],
    category: 'Respiratory'
  },
  {
    id: 'type-2-diabetes',
    name: 'Type 2 Diabetes',
    shortDescription: 'A chronic condition affecting how the body processes blood sugar',
    symptoms: ['Increased thirst', 'Frequent urination', 'Increased hunger', 'Fatigue'],
    category: 'Endocrine'
  },
  {
    id: 'hypertension',
    name: 'Hypertension',
    shortDescription: 'High blood pressure that can lead to heart problems',
    symptoms: ['Headaches', 'Shortness of breath', 'Nosebleeds'],
    category: 'Cardiovascular'
  },
  {
    id: 'asthma',
    name: 'Asthma',
    shortDescription: 'A condition causing airways to narrow and swell',
    symptoms: ['Wheezing', 'Shortness of breath', 'Chest tightness', 'Coughing'],
    category: 'Respiratory'
  },
  {
    id: 'migraine',
    name: 'Migraine',
    shortDescription: 'Severe recurring headaches with various triggers',
    symptoms: ['Intense headache', 'Nausea', 'Light sensitivity', 'Sound sensitivity'],
    category: 'Neurological'
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    shortDescription: 'Inflammation of joints causing pain and stiffness',
    symptoms: ['Joint pain', 'Stiffness', 'Swelling', 'Reduced range of motion'],
    category: 'Musculoskeletal'
  },
  {
    id: 'gastritis',
    name: 'Gastritis',
    shortDescription: 'Inflammation of the stomach lining',
    symptoms: ['Abdominal pain', 'Nausea', 'Vomiting', 'Indigestion'],
    category: 'Gastrointestinal'
  },
  {
    id: 'anxiety-disorder',
    name: 'Anxiety Disorder',
    shortDescription: 'Persistent and excessive worry about various situations',
    symptoms: ['Restlessness', 'Rapid heartbeat', 'Sweating', 'Difficulty concentrating'],
    category: 'Mental Health'
  },
  {
    id: 'eczema',
    name: 'Eczema',
    shortDescription: 'Inflammatory skin condition causing itchy rashes',
    symptoms: ['Itchy skin', 'Dry patches', 'Redness', 'Inflammation'],
    category: 'Dermatological'
  },
  {
    id: 'bronchitis',
    name: 'Bronchitis',
    shortDescription: 'Inflammation of the bronchial tubes',
    symptoms: ['Persistent cough', 'Mucus production', 'Chest discomfort', 'Fatigue'],
    category: 'Respiratory'
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    shortDescription: 'Chronic autoimmune condition affecting the skin',
    symptoms: ['Red patches', 'Silvery scales', 'Itching', 'Burning'],
    category: 'Dermatological'
  },
  {
    id: 'depression',
    name: 'Depression',
    shortDescription: 'Mental health disorder characterized by persistent sadness',
    symptoms: ['Persistent sadness', 'Loss of interest', 'Sleep changes', 'Fatigue'],
    category: 'Mental Health'
  },
  {
    id: 'gerd',
    name: 'GERD',
    shortDescription: 'Chronic digestive disease causing acid reflux',
    symptoms: ['Heartburn', 'Chest pain', 'Difficulty swallowing', 'Regurgitation'],
    category: 'Gastrointestinal'
  },
  {
    id: 'osteoporosis',
    name: 'Osteoporosis',
    shortDescription: 'Condition causing bones to become weak and brittle',
    symptoms: ['Bone fractures', 'Back pain', 'Loss of height', 'Stooped posture'],
    category: 'Musculoskeletal'
  },
  {
    id: 'parkinsons',
    name: 'Parkinson\'s Disease',
    shortDescription: 'Progressive nervous system disorder affecting movement',
    symptoms: ['Tremors', 'Stiffness', 'Balance problems', 'Speech changes'],
    category: 'Neurological'
  },
  {
    id: 'celiac-disease',
    name: 'Celiac Disease',
    shortDescription: 'Immune reaction to eating gluten',
    symptoms: ['Diarrhea', 'Fatigue', 'Weight loss', 'Bloating'],
    category: 'Autoimmune'
  },
  {
    id: 'sleep-apnea',
    name: 'Sleep Apnea',
    shortDescription: 'Sleep disorder causing breathing interruptions',
    symptoms: ['Loud snoring', 'Morning headaches', 'Daytime sleepiness', 'Insomnia'],
    category: 'Sleep Disorders'
  },
  {
    id: 'lupus',
    name: 'Lupus',
    shortDescription: 'Systemic autoimmune disease',
    symptoms: ['Joint pain', 'Rash', 'Fatigue', 'Fever'],
    category: 'Autoimmune'
  },
  {
    id: 'glaucoma',
    name: 'Glaucoma',
    shortDescription: 'Group of eye conditions damaging the optic nerve',
    symptoms: ['Vision loss', 'Eye pain', 'Headaches', 'Blurred vision'],
    category: 'Ophthalmological'
  },
  {
    id: 'multiple-sclerosis',
    name: 'Multiple Sclerosis',
    shortDescription: 'Disease affecting the central nervous system',
    symptoms: ['Numbness', 'Vision problems', 'Balance issues', 'Fatigue'],
    category: 'Neurological'
  },
  {
    id: 'hypothyroidism',
    name: 'Hypothyroidism',
    shortDescription: 'Underactive thyroid gland condition',
    symptoms: ['Fatigue', 'Weight gain', 'Cold sensitivity', 'Depression'],
    category: 'Endocrine'
  },
  {
    id: 'rheumatoid-arthritis',
    name: 'Rheumatoid Arthritis',
    shortDescription: 'Autoimmune disorder affecting joints',
    symptoms: ['Joint pain', 'Stiffness', 'Swelling', 'Fatigue'],
    category: 'Autoimmune'
  },
  {
    id: 'chronic-fatigue',
    name: 'Chronic Fatigue Syndrome',
    shortDescription: 'Complex disorder characterized by extreme fatigue',
    symptoms: ['Extreme fatigue', 'Sleep problems', 'Memory issues', 'Joint pain'],
    category: 'Chronic Conditions'
  },
  {
    id: 'fibromyalgia',
    name: 'Fibromyalgia',
    shortDescription: 'Chronic condition causing widespread musculoskeletal pain',
    symptoms: ['Widespread pain', 'Fatigue', 'Sleep problems', 'Memory issues'],
    category: 'Chronic Conditions'
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome',
    shortDescription: 'Chronic disorder affecting the large intestine',
    symptoms: ['Abdominal pain', 'Bloating', 'Diarrhea', 'Constipation'],
    category: 'Gastrointestinal'
  },
  {
    id: 'tinnitus',
    name: 'Tinnitus',
    shortDescription: 'Ringing or buzzing noise in one or both ears',
    symptoms: ['Ringing in ears', 'Difficulty concentrating', 'Sleep problems', 'Anxiety'],
    category: 'Auditory'
  },
  {
    id: 'vertigo',
    name: 'Vertigo',
    shortDescription: 'Sensation of spinning or dizziness',
    symptoms: ['Dizziness', 'Balance problems', 'Nausea', 'Headache'],
    category: 'Neurological'
  },
  {
    id: 'endometriosis',
    name: 'Endometriosis',
    shortDescription: 'Tissue similar to uterine lining grows outside uterus',
    symptoms: ['Pelvic pain', 'Heavy periods', 'Infertility', 'Fatigue'],
    category: 'Reproductive'
  },
  {
    id: 'carpal-tunnel',
    name: 'Carpal Tunnel Syndrome',
    shortDescription: 'Pressure on median nerve causing hand numbness',
    symptoms: ['Hand numbness', 'Tingling', 'Weakness', 'Pain'],
    category: 'Musculoskeletal'
  },
  {
    id: 'gout',
    name: 'Gout',
    shortDescription: 'Form of arthritis caused by excess uric acid',
    symptoms: ['Joint pain', 'Swelling', 'Redness', 'Limited movement'],
    category: 'Musculoskeletal'
  }
];

const categories = [
  'All',
  'Respiratory',
  'Cardiovascular',
  'Endocrine',
  'Neurological',
  'Gastrointestinal',
  'Mental Health',
  'Dermatological',
  'Musculoskeletal',
  'Autoimmune',
  'Sleep Disorders',
  'Ophthalmological',
  'Chronic Conditions',
  'Auditory',
  'Reproductive'
];

const Diseases = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredDiseases = diseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || disease.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Common Diseases</h1>
      
      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === category
                  ? 'bg-[#C5BAFF] text-white'
                  : 'bg-[#E8F9FF] hover:bg-[#C4D9FF]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Disease Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDiseases.map(disease => (
          <Link
            key={disease.id}
            to={`/diseases/${disease.id}`}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">{disease.name}</h2>
            <p className="text-gray-600 mb-4">{disease.shortDescription}</p>
            <div className="flex flex-wrap gap-2">
              {disease.symptoms.slice(0, 3).map(symptom => (
                <span
                  key={symptom}
                  className="bg-[#E8F9FF] text-sm px-3 py-1 rounded-full"
                >
                  {symptom}
                </span>
              ))}
              {disease.symptoms.length > 3 && (
                <span className="text-sm text-gray-500">+ {disease.symptoms.length - 3} more</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Diseases;