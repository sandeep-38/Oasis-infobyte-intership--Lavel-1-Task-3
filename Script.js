function TemperatureConverter() {
      const InputNumber = document.getElementById("Degrees").value.trim();
      const unit = document.getElementById("unit").value;
      const error = document.getElementById("error");
      const result = document.getElementById("Result");

      const value = parseFloat(InputNumber);

      if (isNaN(value)) {
        error.textContent = "⚠️ Please enter a valid number";
        result.textContent = "--";
        return;
      } else {
        error.textContent = "";
      }

      let converted = "";
      switch (unit) {
        case "Fahrenheit":
          converted = (((value - 32) * 5) / 9).toFixed(4) + " °C | " + ((((value - 32) * 5) / 9) + 273.15).toFixed(4) + " K";
          break;
        case "Celsius":
          converted = ((value * 9) / 5 + 32).toFixed(4) + " °F | " + (value + 273.15).toFixed(4) + " K";
          break;
        case "Kelvin":
          converted = (value - 273.15).toFixed(4) + " °C | " + (((value - 273.15) * 9) / 5 + 32).toFixed(4) + " °F";
          break;
      }

      result.textContent = converted;
    }
