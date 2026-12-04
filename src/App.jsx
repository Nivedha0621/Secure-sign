import React, { useState, useEffect } from 'react';
import { initStorage, getAgreementById } from './data';

import LandingPage from './screens/LandingPage';
import Dashboard from './screens/Dashboard';
import CreateCredit from './screens/CreateCredit';
import AgreementPreview from './screens/AgreementPreview';
import CustomerReview from './screens/CustomerReview';
import IdentityVerification from './screens/IdentityVerification';
import DigitalSignature from './screens/DigitalSignature';
import EStamp from './screens/EStamp';
import SecuredDoc from './screens/SecuredDoc';
import DocumentVault from './screens/DocumentVault';
import Repayments from './screens/Repayments';
import Customers from './screens/Customers';
import Settings from './screens/Settings';
import CustomerPortal from './screens/CustomerPortal';
import Layout from './components/Layout';

export default function App() {
  const [screen, setScreen] = useState('landing');
  const [lang, setLang] = useState('en');
  const [draftAgreement, setDraftAgreement] = useState(null);
  const [selectedAgreementId, setSelectedAgreementId] = useState(null);

  useEffect(() => { initStorage(); }, []);

  const activeAgreement = (() => {
    if (selectedAgreementId) {
      const fromStorage = getAgreementById(selectedAgreementId);
      return fromStorage || draftAgreement;
    }
    return draftAgreement;
  })();

  const navigate = (target) => {
    setScreen(target);
    window.scrollTo(0, 0);
  };

  const handleRoleSelect = (role) => {
    if (role === 'customer') navigate('customerPortal');
    else navigate('dashboard');
  };

  const handleSelectAgreement = (id) => {
    setSelectedAgreementId(id);
    const a = getAgreementById(id);
    setDraftAgreement(a);
  };

  const handleDraftCreated = (draft) => {
    setDraftAgreement(draft);
    setSelectedAgreementId(null);
  };

  const handleAgreementUpdate = (updated) => {
    setDraftAgreement(updated);
  };

  if (screen === 'landing') {
    return (
      <LandingPage
        lang={lang}
        onLangChange={setLang}
        onRoleSelect={handleRoleSelect}
      />
    );
  }

  if (screen === 'customerPortal') {
    return (
      <CustomerPortal
        lang={lang}
        onLangChange={setLang}
        onBack={() => navigate('landing')}
        onViewAgreement={(a) => {
          setDraftAgreement(a);
          setSelectedAgreementId(a.id);
          navigate('customerReview');
        }}
      />
    );
  }

  if (['customerReview', 'identityVerification', 'digitalSignature', 'eStamp', 'securedDoc'].includes(screen)) {
    const FlowMap = {
      customerReview: (
        <CustomerReview lang={lang} agreement={activeAgreement} onNavigate={navigate} />
      ),
      identityVerification: (
        <IdentityVerification
          lang={lang} agreement={activeAgreement}
          onNavigate={navigate} onAgreementUpdate={handleAgreementUpdate}
        />
      ),
      digitalSignature: (
        <DigitalSignature
          lang={lang} agreement={activeAgreement}
          onNavigate={navigate} onAgreementUpdate={handleAgreementUpdate}
        />
      ),
      eStamp: (
        <EStamp
          lang={lang} agreement={activeAgreement}
          onNavigate={navigate} onAgreementUpdate={handleAgreementUpdate}
        />
      ),
      securedDoc: (
        <SecuredDoc lang={lang} agreement={activeAgreement} onNavigate={navigate} fullScreen={true} />
      ),
    };
    return FlowMap[screen] || null;
  }

  const ScreenContent = () => {
    switch (screen) {
      case 'dashboard':
        return <Dashboard lang={lang} onNavigate={navigate} onSelectAgreement={handleSelectAgreement} />;
      case 'createCredit':
        return <CreateCredit lang={lang} onNavigate={navigate} onDraftCreated={handleDraftCreated} />;
      case 'agreementPreview':
        return <AgreementPreview lang={lang} agreement={activeAgreement} onNavigate={navigate} />;
      case 'securedDoc':
        return <SecuredDoc lang={lang} agreement={activeAgreement} onNavigate={navigate} />;
      case 'documents':
        return <DocumentVault lang={lang} onNavigate={navigate} onSelectAgreement={handleSelectAgreement} />;
      case 'repayments':
        return <Repayments lang={lang} selectedAgreementId={selectedAgreementId} />;
      case 'customers':
        return <Customers lang={lang} />;
      case 'settings':
        return <Settings lang={lang} onLangChange={setLang} />;
      default:
        return (
          <div className="p-6 text-center text-slate-500">
            <button onClick={() => navigate('dashboard')} className="text-blue-700 underline">Go to Dashboard</button>
          </div>
        );
    }
  };

  return (
    <Layout
      currentScreen={screen}
      onNavigate={navigate}
      lang={lang}
      onLangChange={setLang}
      retailerName="Kumar Stores"
    >
      <ScreenContent />
    </Layout>
  );
}
