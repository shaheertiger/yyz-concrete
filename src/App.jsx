import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ConcreteContractorToronto from './pages/ConcreteContractorToronto';
import ConcreteDrivewayToronto from './pages/ConcreteDrivewayToronto';
import ConcreteRepairToronto from './pages/ConcreteRepairToronto';
import ReadyMixDeliveryToronto from './pages/ReadyMixDeliveryToronto';
import ConcreteSlabToronto from './pages/ConcreteSlabToronto';
import StampedConcreteToronto from './pages/StampedConcreteToronto';
import CommercialConcreteContractorToronto from './pages/CommercialConcreteContractorToronto';
import ReadyMixConcretePricesToronto from './pages/ReadyMixConcretePricesToronto';
import ReadyMixConcreteMississauga from './pages/ReadyMixConcreteMississauga';
import ConcreteDeliveryBrampton from './pages/ConcreteDeliveryBrampton';
import ReadyMixConcreteVaughan from './pages/ReadyMixConcreteVaughan';
import ConcreteDeliveryMarkham from './pages/ConcreteDeliveryMarkham';
import ReadyMixConcreteScarborough from './pages/ReadyMixConcreteScarborough';
import ConcreteDeliveryNorthYork from './pages/ConcreteDeliveryNorthYork';
import ReadyMixConcreteEtobicoke from './pages/ReadyMixConcreteEtobicoke';
import ConcreteDeliveryRichmondHill from './pages/ConcreteDeliveryRichmondHill';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/concrete-contractor-toronto/" element={<ConcreteContractorToronto />} />
        <Route path="/concrete-driveway-toronto/" element={<ConcreteDrivewayToronto />} />
        <Route path="/concrete-repair-toronto/" element={<ConcreteRepairToronto />} />
        <Route path="/ready-mix-concrete-delivery-toronto/" element={<ReadyMixDeliveryToronto />} />
        <Route path="/concrete-slab-toronto/" element={<ConcreteSlabToronto />} />
        <Route path="/stamped-concrete-toronto/" element={<StampedConcreteToronto />} />
        <Route path="/commercial-concrete-contractor-toronto/" element={<CommercialConcreteContractorToronto />} />
        <Route path="/ready-mix-concrete-prices-toronto/" element={<ReadyMixConcretePricesToronto />} />
        <Route path="/ready-mix-concrete-mississauga/" element={<ReadyMixConcreteMississauga />} />
        <Route path="/concrete-delivery-brampton/" element={<ConcreteDeliveryBrampton />} />
        <Route path="/ready-mix-concrete-vaughan/" element={<ReadyMixConcreteVaughan />} />
        <Route path="/concrete-delivery-markham/" element={<ConcreteDeliveryMarkham />} />
        <Route path="/ready-mix-concrete-scarborough/" element={<ReadyMixConcreteScarborough />} />
        <Route path="/concrete-delivery-north-york/" element={<ConcreteDeliveryNorthYork />} />
        <Route path="/ready-mix-concrete-etobicoke/" element={<ReadyMixConcreteEtobicoke />} />
        <Route path="/concrete-delivery-richmond-hill/" element={<ConcreteDeliveryRichmondHill />} />
        <Route path="/privacy-policy/" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service/" element={<TermsOfService />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
