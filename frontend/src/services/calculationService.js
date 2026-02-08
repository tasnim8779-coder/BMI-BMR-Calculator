// src/services/calculationService.js
import { supabase } from '../config/supabaseClient';

/**
 * BMI/BMR Calculation Service
 * Handles all calculation-related operations with Supabase
 */

// Calculate BMI
export const calculateBMI = (weight, height, unitSystem = 'metric') => {
  let bmi;
  
  if (unitSystem === 'imperial') {
    // weight in lbs, height in inches
    bmi = (weight / (height * height)) * 703;
  } else {
    // weight in kg, height in cm
    const heightInMeters = height / 100;
    bmi = weight / (heightInMeters * heightInMeters);
  }
  
  return parseFloat(bmi.toFixed(2));
};

// Get BMI Category
export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi < 25) return 'Normal weight';
  if (bmi >= 25 && bmi < 30) return 'Overweight';
  return 'Obese';
};

// Calculate BMR (Mifflin-St Jeor Equation)
export const calculateBMR = (weight, height, age, gender, unitSystem = 'metric') => {
  let bmr;
  
  if (unitSystem === 'imperial') {
    // Convert imperial to metric
    weight = weight * 0.453592; // lbs to kg
    height = height * 2.54; // inches to cm
  }
  
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  
  return parseFloat(bmr.toFixed(2));
};

// Calculate TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (bmr, activityLevel) => {
  const activityMultipliers = {
    sedentary: 1.2,        // Little or no exercise
    light: 1.375,          // Light exercise 1-3 days/week
    moderate: 1.55,        // Moderate exercise 3-5 days/week
    active: 1.725,         // Heavy exercise 6-7 days/week
    very_active: 1.9       // Very heavy exercise, physical job
  };
  
  const multiplier = activityMultipliers[activityLevel] || 1.2;
  return parseFloat((bmr * multiplier).toFixed(2));
};

// Calculate calorie goal based on weight goal
export const calculateCalorieGoal = (tdee, goalType) => {
  const adjustments = {
    lose: -500,      // Lose 1 lb/week (0.5 kg/week)
    maintain: 0,
    gain: 500        // Gain 1 lb/week (0.5 kg/week)
  };
  
  const adjustment = adjustments[goalType] || 0;
  return parseFloat((tdee + adjustment).toFixed(2));
};

// Save calculation to Supabase
export const saveCalculation = async (calculationData) => {
  const {
    gender,
    age,
    weight,
    height,
    activityLevel,
    unitSystem,
    goalType,
    targetWeight
  } = calculationData;

  // Perform calculations
  const bmi = calculateBMI(weight, height, unitSystem);
  const bmiCategory = getBMICategory(bmi);
  const bmr = calculateBMR(weight, height, age, gender, unitSystem);
  const tdee = calculateTDEE(bmr, activityLevel);
  const caloriesGoal = goalType ? calculateCalorieGoal(tdee, goalType) : null;

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  // Prepare data for database
  const dataToInsert = {
    user_id: user?.id || null, // null for anonymous users
    gender,
    age,
    weight,
    height,
    activity_level: activityLevel,
    unit_system: unitSystem,
    bmi,
    bmi_category: bmiCategory,
    bmr,
    tdee,
    goal_type: goalType || null,
    target_weight: targetWeight || null,
    calories_goal: caloriesGoal
  };

  const { data, error } = await supabase
    .from('calculations')
    .insert([dataToInsert])
    .select()
    .single();

  if (error) {
    console.error('Error saving calculation:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Get user's calculation history
export const getUserCalculations = async (limit = 10) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: [], error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('calculations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching calculations:', error);
    return { data: [], error };
  }

  return { data, error: null };
};

// Get latest calculation
export const getLatestCalculation = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('calculations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== 'PGRST116') { // PGRST116 is "no rows returned"
    console.error('Error fetching latest calculation:', error);
    return { data: null, error };
  }

  return { data, error: null };
};

// Delete a calculation
export const deleteCalculation = async (calculationId) => {
  const { error } = await supabase
    .from('calculations')
    .delete()
    .eq('id', calculationId);

  if (error) {
    console.error('Error deleting calculation:', error);
    return { error };
  }

  return { error: null };
};

// Get calculation statistics
export const getCalculationStats = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { data: null, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('calculations')
    .select('weight, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching stats:', error);
    return { data: null, error };
  }

  // Calculate weight trend
  const stats = {
    totalCalculations: data.length,
    weightTrend: data.map(calc => ({
      weight: calc.weight,
      date: calc.created_at
    })),
    startWeight: data[0]?.weight || null,
    currentWeight: data[data.length - 1]?.weight || null,
    weightChange: data.length > 1 
      ? (data[data.length - 1].weight - data[0].weight).toFixed(2)
      : 0
  };

  return { data: stats, error: null };
};
