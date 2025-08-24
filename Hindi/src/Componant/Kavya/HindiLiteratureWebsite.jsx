import React, { useState } from 'react';
import { Calendar, MapPin, BookOpen, Users, ChevronDown } from 'lucide-react';

const HindiLiteratureWebsite = () => {
  const [activeTab, setActiveTab] = useState('रीतिकाल');
  const [selectedKaal, setSelectedKaal] = useState('रीतिकाल');
  const [selectedLetter, setSelectedLetter] = useState('सभी');

   
  const poets = [
    {
      id: 1,
      name: 'अब्दुर्रहमान \'प्रेमी\'',
      description: 'रीतिकालीन नवशिख परंपरा के कवि।',
      year: '1681-1741',
      location: 'दिल्ली',
      works: 32,
      sections: 2,
      kaal: 'रीतिकाल'
    },
    {
      id: 2,
      name: 'अलबेलीअलि',
      description: 'राधाकृष्ण भक्त। विष्णु स्वामी संप्रदाय से संबंध। वृजभाषा के शिष्य। मुगल भ...',
      year: '1713',
      location: 'दिल्ली',
      works: 10,
      sections: 1,
      kaal: 'रीतिकाल'
    },
    {
      id: 3,
      name: 'आलम',
      description: 'रीतिकालीन कवि। श्रृंगार रस के प्रमुख कवि। नीति और भक्ति के भी रचयिता।',
      year: '1690-1750',
      location: 'आगरा',
      works: 25,
      sections: 3,
      kaal: 'रीतिकाल'
    },
    {
      id: 4,
      name: 'मैथिलीशरण गुप्त',
      description: 'राष्ट्रकवि। भारतेंदु युग के प्रमुख कवि। खड़ी बोली के विकास में योगदान।',
      year: '1886-1964',
      location: 'झांसी',
      works: 45,
      sections: 8,
      kaal: 'आधुनिक काल'
    },
    {
      id: 5,
      name: 'जयशंकर प्रसाद',
      description: 'छायावाद के प्रमुख स्तंभ। कामायनी के रचयिता। नाटक और कहानी के भी लेखक।',
      year: '1889-1937',
      location: 'वाराणसी',
      works: 38,
      sections: 6,
      kaal: 'आधुनिक काल'
    },
    {
      id: 6,
      name: 'तुलसीदास',
      description: 'रामचरितमानस के रचयिता। भक्तिकाल के सर्वश्रेष्ठ कवि। अवधी भाषा के महाकवि।',
      year: '1532-1623',
      location: 'अयोध्या',
      works: 12,
      sections: 4,
      kaal: 'भक्तिकाल'
    },
    {
      id: 7,
      name: 'सूरदास',
      description: 'कृष्ण भक्त कवि। सूरसागर के रचयिता। वात्सल्य रस के अप्रतिम कवि।',
      year: '1478-1583',
      location: 'मथुरा',
      works: 28,
      sections: 5,
      kaal: 'भक्तिकाल'
    }
  ];

  const kaalOptions = ['सभी कवि', 'आधुनिक काल', 'रीतिकाल', 'भक्तिकाल', 'आदिकाल'];
  const hindiLetters = ['सभी', 'अ', 'आ', 'इ', 'उ', 'ए', 'ओ', 'क', 'ख', 'ग', 'घ', 'च', 'छ', 'ज', 'झ', 'ट', 'ठ', 'ड', 'ढ', 'त', 'थ', 'द', 'ध', 'न', 'प', 'फ', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व', 'श', 'ष', 'स', 'ह'];

  const filteredPoets = poets.filter(poet => {
    const kaalMatch = selectedKaal === 'सभी कवि' || poet.kaal === selectedKaal;
    const letterMatch = selectedLetter === 'सभी' || poet.name.charAt(0) === selectedLetter;
    return kaalMatch && letterMatch;
  });

  const tabs = ['सभी कवि', 'आधुनिक काल', 'रीतिकाल', 'भक्तिकाल', 'आदिकाल'];

  const PoetCard = ({ poet }) => (
    <div className="flex items-center p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
      <div className="w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
        <div className="w-12 h-12 bg-orange-300 rounded-full"></div>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-medium text-blue-600 hover:text-blue-800 cursor-pointer mb-1">
          {poet.name}
        </h3>
        <p className="text-gray-600 text-sm mb-2 leading-relaxed">
          {poet.description}
        </p>
        <div className="flex items-center text-sm text-blue-600 space-x-4">
          <span>{poet.sections} सदस्य</span>
          <span>{poet.works} कृतियां</span>
        </div>
      </div>
      
      <div className="text-right text-sm text-gray-500 flex-shrink-0 ml-4">
        <div className="flex items-center mb-1">
          <Calendar className="w-4 h-4 mr-1" />
          {poet.year}
        </div>
        <div className="flex items-center">
          <MapPin className="w-4 h-4 mr-1" />
          {poet.location}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-red-600 mb-4">रीतिकाल</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            काव्यशास्त्र की विशेष परिपाटी का अनुसरण करने के कारण 1643 ई. से 1843 ई. के समय को साहित्य का रीतिकाल कहा गया है। घोर भृगार काव्य के अतिरिक्त इस दौर में भार्तृक प्रेम, वीरता और नीतिपरक कविताएं लिखी गईं।
          </p>
          
          {/* Navigation Tabs */}
          <div className="flex space-x-0 border-b">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'text-red-600 border-red-600'
                    : 'text-gray-500 border-transparent hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Main Content Area */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border">
              {filteredPoets.length > 0 ? (
                filteredPoets.map((poet) => (
                  <PoetCard key={poet.id} poet={poet} />
                ))
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-4xl mb-4">📚</div>
                  <p>कोई कवि नहीं मिला</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 space-y-4">
            {/* Filter Section */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold text-gray-800">कवियों की सूची</h3>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  {kaalOptions.map((kaal) => (
                    <button
                      key={kaal}
                      onClick={() => setSelectedKaal(kaal)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        selectedKaal === kaal
                          ? 'bg-orange-100 text-orange-800'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {kaal}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Letter Filter */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold text-gray-800">अक्षर के अनुसार</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-6 gap-2">
                  {hindiLetters.map((letter) => (
                    <button
                      key={letter}
                      onClick={() => setSelectedLetter(letter)}
                      className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                        selectedLetter === letter
                          ? 'bg-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {letter === 'सभी' ? '◯' : letter}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Categories */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold text-gray-800">अन्य श्रेणियां</h3>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  {['आचार्य', 'अनुशिखा', 'अवधी', 'ब्रजभाषा', 'बावनी संप्रदाय'].map((category) => (
                    <button
                      key={category}
                      className="w-full text-left px-3 py-2 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HindiLiteratureWebsite;