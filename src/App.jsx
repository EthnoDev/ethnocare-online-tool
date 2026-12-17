import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

// Pages
import MainWelcome from "./pages/Welcome";
import SizingAmputationSelection from "./pages/sizing/AmputationSelection";
import SizingProductSelection from "./pages/sizing/ProductSelection";
import SizingTTSuspensionSelection from "./pages/sizing/overlay/TT/SuspensionSelection";
import SizingTTCircumference from "./pages/sizing/overlay/TT/Circumference";
import SizingTTCircumferenceVac from "./pages/sizing/overlay/TT/CircumferenceVac";
import SizingTTLength from "./pages/sizing/overlay/TT/Length";
import SizingTTLengthVac from "./pages/sizing/overlay/TT/LengthVac";
import OrientationSelection from "./pages/sizing/overlay/TT/OrientationSelection";
import SizeTT from "./pages/sizing/overlay/TT/Size";
import SizingTFSuspensionSelection from "./pages/sizing/overlay/TF/SuspensionSelection";
import SizingTFLength from "./pages/sizing/overlay/TF/Length";
import SizingTFLengthVac from "./pages/sizing/overlay/TF/LengthVac";
import SizingTFCircumference from "./pages/sizing/overlay/TF/Circumference";
import SizingTFCircumferenceVac from "./pages/sizing/overlay/TF/CircumferenceVac";
import SizeTF from "./pages/sizing/overlay/TF/Size";
import SizingUnderlaySealSelection from "./pages/sizing/underlay/SealSelection";
import SizingUnderlayLength from "./pages/sizing/underlay/Length";
import SizingUnderlayCircumference from "./pages/sizing/underlay/Circumference";
import SizingUnderlayCircumference2 from "./pages/sizing/underlay/Circumference2";
import SizingUnderlaySiliconeSelection from "./pages/sizing/underlay/SiliconeSelection";
import SizeUnderlay from "./pages/sizing/underlay/Size";
import SizingLinerActivityLevelSelection from "./pages/sizing/liner/ActivityLevelSelection";
import SizingLinerMaterialSelection from "./pages/sizing/liner/MaterialSelection";
import SizingLinerTTCircumference from "./pages/sizing/liner/TT/Circumference";
import SizingLinerTFCircumference from "./pages/sizing/liner/TF/Circumference";
import SizingLinerLength from "./pages/sizing/liner/Length";
import SizingLinerSuspensionSelection from "./pages/sizing/liner/SuspensionSelection";
import SizingLinerThicknessSelection from "./pages/sizing/liner/ThicknessSelection";
import SizeLiner from "./pages/sizing/liner/Size";
import AssistanceAmputationSelection from "./pages/assistance/AmputationSelection";
import AssistanceProductSelection from "./pages/assistance/ProductSelection";
import AssistanceSelection from "./pages/assistance/AssistanceSelection";
import AssistanceSizeSelection from "./pages/assistance/SizeSelection";
import AssistanceProblemSelection from "./pages/assistance/ProblemSelection";
import AssistancePressurePoints from "./pages/assistance/problems/PressurePoints";
import AssistanceBadFit from "./pages/assistance/problems/BadFit/BadFit";
import AssistanceMoving from "./pages/assistance/problems/BadFit/Moving";
import AssistanceStirrup from "./pages/assistance/problems/BadFit/Stirrup";
import DistributorsProductSelection from "./pages/distributors/ProductSelection";
import DistributorsRegionSelection from "./pages/distributors/RegionSelection";
import Distributors from "./pages/distributors/Distributors";
import AssistanceAdjustmentGuides from "./pages/assistance/problems/BadFit/AdjustmentGuides";
import AssistanceBadFitSizing from "./pages/assistance/problems/BadFit/Sizing";
import AssistanceBadFitVerifySize from "./pages/assistance/problems/BadFit/VerifySize";
import AssistanceOther from "./pages/assistance/problems/Other";
import AssistanceComingSoon from "./pages/assistance/problems/ComingSoon";
import AssistanceInflDefl from "./pages/assistance/problems/InflDefl/InflDefl";
import AssistanceSmartPump from "./pages/assistance/problems/InflDefl/SmartPump";
import AssistanceAirLoss from "./pages/assistance/problems/AirLoss/AirLoss";
import AssistancePumpMaintenance from "./pages/assistance/problems/AirLoss/PumpMaintenance";
import AssistanceReturn from "./pages/assistance/problems/AirLoss/Return";
import ReturnAssistanceTool from "./pages/return/AssistanceTool";
import ReturnBasicInformations from "./pages/return/BasicInformations";
import ReturnCustomerInformations from "./pages/return/CustomerInformations";
import ReturnOptions from "./pages/return/ReturnOptions";
import ReturnComplete from "./pages/return/ReturnComplete";
import ProductInformationOverlay from "./pages/return/overlay/ProductInformations";
import IdentifyProblemOverlay from "./pages/return/overlay/IdentifyProblem";
import LeakTestingOverlay from "./pages/return/overlay/LeakTesting";
import PumpMaintenanceOverlay from "./pages/return/overlay/PumpMaintenance";
import AdditionalInformationOverlay from "./pages/return/overlay/AdditionalInformation";
import AdditionalInformation2Overlay from "./pages/return/overlay/AdditionalInformation2";
import ProductInformationUnderlay from "./pages/return/underlay/ProductInformations";
import ProductInformationLiner from "./pages/return/liner/ProductInformations";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainWelcome />} />
        <Route path="/return" element={<ReturnAssistanceTool />} />
        <Route path="/return/basic-information" element={<ReturnBasicInformations />} />
        <Route path="/return/customer-information" element={<ReturnCustomerInformations />} />
        <Route path="/return/options" element={<ReturnOptions />} />
        <Route path="/return/complete" element={<ReturnComplete />} />
        <Route path="/return/overlay/product-information" element={<ProductInformationOverlay />} />
        <Route path="/return/overlay/identify-problem" element={<IdentifyProblemOverlay />} />
        <Route path="/return/overlay/leak-testing" element={<LeakTestingOverlay />} />
        <Route path="/return/overlay/pump-maintenance" element={<PumpMaintenanceOverlay />} />
        <Route path="/return/overlay/additional-information" element={<AdditionalInformationOverlay />} />
        <Route path="/return/overlay/additional-information-2" element={<AdditionalInformation2Overlay />} />
        <Route path="/return/underlay/product-information" element={<ProductInformationUnderlay />} />
        <Route path="/return/liner/product-information" element={<ProductInformationLiner />} />
        <Route path="/distributors" element={<Navigate to="/distributors/product" replace />} />
        <Route path="/distributors/amputation" element={<Navigate to="/distributors/product" replace />} />
        <Route path="/distributors/product" element={<DistributorsProductSelection />} />
        <Route path="/distributors/region" element={<DistributorsRegionSelection />} />
        <Route path="/distributors/list" element={<Distributors />} />
        <Route path="/sizing" element={<Navigate to="/sizing/product" replace />} />
        <Route path="/sizing/units" element={<Navigate to="/sizing/product" replace />} />
        <Route path="/sizing/amputation" element={<SizingAmputationSelection />} />
        <Route path="/sizing/product" element={<SizingProductSelection />} />
        <Route path="/sizing/TTsuspension" element={<SizingTTSuspensionSelection />} />
        <Route path="/sizing/TTcircumference" element={<SizingTTCircumference />} />
        <Route path="/sizing/TTcircumference-vac" element={<SizingTTCircumferenceVac />} />
        <Route path="/sizing/TTlength" element={<SizingTTLength />} />
        <Route path="/sizing/TTlength-vac" element={<SizingTTLengthVac />} />
        <Route path="/sizing/TTorientation" element={<OrientationSelection />} />
        <Route path="/sizing/TTsize" element={<SizeTT />} />
        <Route path="/sizing/TFsuspension" element={<SizingTFSuspensionSelection />} />
        <Route path="/sizing/TFlength" element={<SizingTFLength />} />
        <Route path="/sizing/TFlength-vac" element={<SizingTFLengthVac />} />
        <Route path="/sizing/TFcircumference" element={<SizingTFCircumference />} />
        <Route path="/sizing/TFcircumference-vac" element={<SizingTFCircumferenceVac />} />
        <Route path="/sizing/TFsize" element={<SizeTF />} />
        <Route path="/assistance" element={<Navigate to="/assistance/product" replace />} />
        <Route path="/assistance/amputation" element={<AssistanceAmputationSelection />} />
        <Route path="/assistance/product" element={<AssistanceProductSelection />} />
        <Route path="/assistance/selection" element={<AssistanceSelection />} />
        <Route path="/assistance/size" element={<AssistanceSizeSelection />} />
        <Route path="/assistance/problem" element={<AssistanceProblemSelection />} />
        <Route path="/assistance/problem/pressure" element={<AssistancePressurePoints />} />
        <Route path="/assistance/problem/bad-fit" element={<AssistanceBadFit />} />
        <Route path="/assistance/problem/bad-fit/sizing" element={<AssistanceBadFitSizing />} />
        <Route path="/assistance/problem/bad-fit/verify-size" element={<AssistanceBadFitVerifySize />} />
        <Route path="/assistance/problem/bad-fit/moving" element={<AssistanceMoving />} />
        <Route path="/assistance/problem/bad-fit/stirrup" element={<AssistanceStirrup />} />
        <Route path="/assistance/problem/bad-fit/adjustment-guides" element={<AssistanceAdjustmentGuides />} />
        <Route path="/assistance/problem/other" element={<AssistanceOther />} />
        <Route path="/assistance/problem/coming-soon" element={<AssistanceComingSoon />} />
        <Route path="/assistance/problem/inflation-deflation" element={<AssistanceInflDefl />} />
        <Route path="/assistance/problem/inflation-deflation/smart-pump" element={<AssistanceSmartPump />} />
        <Route path="/assistance/problem/air-loss" element={<AssistanceAirLoss />} />
        <Route path="/assistance/problem/air-loss/pump-maintenance" element={<AssistancePumpMaintenance />} />
        <Route path="/assistance/problem/air-loss/return" element={<AssistanceReturn />} />
        <Route path="/sizing/underlay/seal" element={<SizingUnderlaySealSelection />} />
        <Route path="/sizing/underlay/length" element={<SizingUnderlayLength />} />
        <Route path="/sizing/underlay/circumference" element={<SizingUnderlayCircumference />} />
        <Route path="/sizing/underlay/circumference2" element={<SizingUnderlayCircumference2 />} />
        <Route path="/sizing/underlay/silicone" element={<SizingUnderlaySiliconeSelection />} />
        <Route path="/sizing/underlay/size" element={<SizeUnderlay />} />
        <Route path="/sizing/liner/activity" element={<SizingLinerActivityLevelSelection />} />
        <Route path="/sizing/liner/material" element={<SizingLinerMaterialSelection />} />
        <Route path="/sizing/liner/tt/circumference" element={<SizingLinerTTCircumference />} />
        <Route path="/sizing/liner/tf/circumference" element={<SizingLinerTFCircumference />} />
        <Route path="/sizing/liner/length" element={<SizingLinerLength />} />
        <Route path="/sizing/liner/suspension" element={<SizingLinerSuspensionSelection />} />
        <Route path="/sizing/liner/thickness" element={<SizingLinerThicknessSelection />} />
        <Route path="/sizing/liner/size" element={<SizeLiner />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
      <Analytics />
    </Router>
  );
}
