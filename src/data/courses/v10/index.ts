import { TAP_HAND_BANKS } from './tap-hand';
import type { LessonBank } from '../v8/bank';
import { mDisplacement, mPosition, mSpeed } from './mech-u1';
import { mAvgSpeed, mRelative, mVelocity, mVelocityDir } from './mech-u1b';
import { mAcceleration, mCalcAccel, mCurvedPt, mGraphs } from './mech-u5a';
import { mDirectionChange, mVtArea, mVtGraphs, mVtSlope } from './mech-u5b';
import { mChooseEq, mFreefall, mSuvat, mThrown } from './mech-u6';
import { m2d, mComponentsMotion, mHorizontal, mProjectile, mRange } from './mech-u4';
import { mFbd, mFirstLaw, mMassWeight, mNewton, mThirdLaw, sForces } from './mech-u2';
import { mDrag, mFriction, mIncline, mNormal, mPulleys, mTension, sHooke } from './mech-u7';
import { mConservation, mEfficiency, mEnergy, mGpe, mKinetic, mNonconservative, mPower, mWorkAngle } from './mech-u3';
import { mCollisions1d, mConserveMomentum, mElastic, mImpulse, mMomentum, mMomentum2d } from './mech-u8';
import { aCircular, aGravitation, mCentripetalForce, mFieldStrength } from './mech-circ';
import { eAttract, eCharge, eChargeTransfer, eConductors, eCoulomb } from './elec-u1';
import { eCurrent, eEnergy, eIvGraphs, eOhm, ePd, ePower, eResistance } from './elec-u2';
import { eCapEnergy, eCapacitors, eField, eFieldDirection, ePe, ePotential } from './elec-u3';
import { eCircuits, eEquivalent, eKirchhoff, eKvl, eMeasuring, eParallel, eSymbols } from './elec-u4';
import { aEm, eGenerators, eInduction, eMagneticFields, eWireForce } from './elec-u5';
import { aConvection, aHeat, aInternal, aLatent, aRadiation, aSpecificHeat, aThermo } from './adv-u2';
import { aBernoulli, aBuoyancy, aEngines, aFluidPressure, aGas, aGasWork, sPressure, xFluids } from './adv-gas-fluids';
import { aAtom, aDuality, aEnergyLevels, aModern, aPhotoelectric } from './adv-u3';
import { fArrows, fComponents, fGraphs, fRearrange, fVectorAdd, fVectors } from './found-b';
import { fDimanalysis, fDimensions, fMeasurement, fNotation, fPrefixes, fSigfigs, fUncertainty } from './found-a';
import { sAngledLever, sBeam, sCom, sCombined, sCouples, sLevers, sStability } from './statics-b';
import { mRotation, sBalanced1d, sCwAcw, sEquilibrium, sEquilibrium2d, sMoments, sResolving, sRotEquilibrium } from './statics-a';
import { wEmSpectrum, wLenses, wLightInterference, wMirrors, wPlaneMirrors, wRayDiagrams, wRefraction, wTir } from './waves-u4';
import { wDiffraction, wInterference, wPitch, wSound, wStanding, wSuperposition } from './waves-u2';
import { wDiagrams, wFrequency, wProperties, wReflection, wSpeed } from './waves-u1';
import { wAmplitude, wOscillations, wPendulum, wPeriod, wShm, wShmIntro } from './waves-u3';
import { xAirspeed, xClimb, xDrag, xFlight, xLevel, xLift, xPropulsion, xStability, xTurning } from './aero-u3';
import { aOrbits, xCircularOrbits, xElliptical, xEscape, xGravityAltitude, xOrbitalEnergy, xOrbitalSpeed } from './aero-u2';
import { xDeltav, xLaunch, xMission, xReentry, xRocketMomentum, xSpacecraft, xStages, xThrust, xWeightless } from './aero-u1u4';
import { aFissionFusion, aHalfLife, aIsotopes, aLengthContraction, aLightSpeed, aMassEnergy, aModels, aNuclear, aRelativity, aTimeDilation } from './adv-u5u6';

/** v10 question banks: lessons that had fewer than 25 questions, filled out unit by unit. */
export const V10_BANKS: LessonBank[] = [
  // Mechanics unit 1: describing motion
  mPosition, mDisplacement, mSpeed, mAvgSpeed, mVelocityDir, mRelative, mVelocity,
  // Mechanics unit 5: acceleration and motion graphs
  mAcceleration, mCalcAccel, mGraphs, mCurvedPt, mVtGraphs, mVtSlope, mVtArea, mDirectionChange,
  // Mechanics unit 6: constant-acceleration equations and free fall
  mSuvat, mChooseEq, mFreefall, mThrown,
  // Mechanics unit 4: motion in two dimensions and projectiles
  m2d, mComponentsMotion, mHorizontal, mProjectile, mRange,
  // Mechanics unit 2: forces and Newton’s laws
  sForces, mFirstLaw, mNewton, mMassWeight, mThirdLaw, mFbd,
  // Mechanics unit 7: applying forces
  mIncline, mNormal, mFriction, mDrag, mPulleys, mTension, sHooke,
  // Mechanics unit 3: work, energy and power
  mEnergy, mWorkAngle, mKinetic, mGpe, mConservation, mNonconservative, mPower, mEfficiency,
  // Mechanics unit 8: momentum and collisions
  mImpulse, mMomentum, mConserveMomentum, mCollisions1d, mElastic, mMomentum2d,
  // Mechanics: circular motion and gravitation
  aCircular, mCentripetalForce, aGravitation, mFieldStrength,
  // Electricity unit 1: electric charge
  eCharge, eAttract, eConductors, eChargeTransfer, eCoulomb,
  // Electricity unit 2: current, voltage and resistance
  eCurrent, ePd, eResistance, eOhm, eIvGraphs, ePower, eEnergy,
  // Electricity unit 3: fields, potential and capacitors
  eField, eFieldDirection, ePotential, ePe, eCapacitors, eCapEnergy,
  // Electricity unit 4: circuits
  eSymbols, eCircuits, eParallel, eEquivalent, eMeasuring, eKirchhoff, eKvl,
  // Electricity unit 5: magnetism and induction
  eMagneticFields, aEm, eWireForce, eInduction, eGenerators,
  // Advanced unit 2: thermal physics
  aThermo, aInternal, aHeat, aConvection, aRadiation, aSpecificHeat, aLatent,
  // Advanced units 4 and 7: gases, engines and fluids
  aGas, aGasWork, aEngines, sPressure, aFluidPressure, aBuoyancy, xFluids, aBernoulli,
  // Advanced unit 3: atoms and quanta
  aAtom, aEnergyLevels, aModern, aPhotoelectric, aDuality,
  // Advanced units 5 and 6: nuclear physics and relativity
  aIsotopes, aNuclear, aHalfLife, aFissionFusion, aMassEnergy, aRelativity, aLightSpeed, aTimeDilation, aLengthContraction, aModels,
  // Aerospace units 1 and 4: rockets and spaceflight
  xThrust, xRocketMomentum, xLaunch, xDeltav, xStages, xWeightless, xReentry, xSpacecraft, xMission,
  // Aerospace unit 2: orbits
  xGravityAltitude, aOrbits, xOrbitalSpeed, xCircularOrbits, xElliptical, xOrbitalEnergy, xEscape,
  // Aerospace unit 3: flight
  xFlight, xLift, xDrag, xPropulsion, xStability, xLevel, xClimb, xTurning, xAirspeed,
  // Waves unit 3: oscillations
  wOscillations, wPeriod, wAmplitude, wShmIntro, wPendulum, wShm,
  // Waves unit 1: wave properties
  wProperties, wFrequency, wDiagrams, wReflection, wSpeed,
  // Waves unit 2: superposition and sound
  wDiffraction, wSuperposition, wInterference, wStanding, wSound, wPitch,
  // Waves unit 4: light
  wEmSpectrum, wMirrors, wPlaneMirrors, wRefraction, wTir, wLenses, wRayDiagrams, wLightInterference,
  // Statics, part A: equilibrium and moments
  sEquilibrium, sBalanced1d, sResolving, sEquilibrium2d, sMoments, mRotation, sCwAcw, sRotEquilibrium,
  // Statics, part B: levers, couples, centre of mass, stability, beams
  sAngledLever, sLevers, sCouples, sCom, sStability, sBeam, sCombined,
  // Foundations, part A: measurement and units
  fMeasurement, fUncertainty, fSigfigs, fNotation, fPrefixes, fDimensions, fDimanalysis,
  // Foundations, part B: vectors, graphs and rearranging
  fVectors, fArrows, fVectorAdd, fComponents, fGraphs, fRearrange,
  // v10: pick-the-graph and tap-the-arrow questions
  ...TAP_HAND_BANKS,
];
