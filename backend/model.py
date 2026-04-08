def predict_logic(rainfall, temperature, reservoir_level):
    """
    ML or rule-based model logic to predict water scarcity.
    Predicts the trend for the next 6 months.
    """
    predictions = []
    current_level = reservoir_level
    
    for month in range(1, 7):
        # Rule-based calculation simulating reservoir changes
        # Higher rainfall increases level, higher temp decreases it
        rain_increase = rainfall * 0.4
        evaporation = temperature * 0.5
        
        current_level = current_level + rain_increase - evaporation
        current_level = max(0, min(100, current_level)) # Keep within 0-100%
        
        # Classification
        if current_level < 30:
            status = "Scarcity"
            suggestion = "Save water immediately."
        elif current_level > 80:
            status = "Surplus"
            suggestion = "Store excess water."
        else:
            status = "Normal"
            suggestion = "Maintain standard usage."
            
        predictions.append({
            "month": f"M{month}",
            "level": round(current_level, 2),
            "status": status,
            "suggestion": suggestion
        })
        
    return predictions
