/**
 * app.js
 * Application entry point and coordinator
 * Initializes the app, sets up event listeners, and coordinates interactions
 */

const App = {
  /**
   * Initializes the application
   * Called when the DOM is ready
   */
  init: function () {
    this.populateInitialData();
    this.setupEventListeners();
    this.logInitialization();
  },

  /**
   * Populates initial UI data (e.g., cities list)
   */
  populateInitialData: function () {
    // Use new CONFIG method for populating cities
    CONFIG.populateCitiesDataList();
    
    // Setup auto distance fill functionality
    CONFIG.setupAutoDistanceFill();
  },

  /**
   * Sets up all event listeners for the application
   */
  setupEventListeners: function () {
    // Form submission
    const form = document.getElementById("calculator-form");
    if (form) {
      form.addEventListener("submit", (e) => this.handleFormSubmit(e));
    }

    // Manual distance checkbox
    const manualDistanceCheckbox = document.getElementById("manual-distance");
    if (manualDistanceCheckbox) {
      manualDistanceCheckbox.addEventListener("change", (e) =>
        this.handleManualDistanceToggle(e)
      );
    }

    // Note: Auto distance fill is now handled by CONFIG.setupAutoDistanceFill()
  },

  /**
   * Validates all user inputs before calculation
   * @param {Object} input - Input object from UI.getFormInput()
   * @returns {Object} Validation result with isValid boolean and message
   */
  validateInput: function (input) {
    // Check if origin is provided
    if (!input.origin || input.origin.length === 0) {
      return {
        isValid: false,
        message: "Por favor, preencha a cidade de origem.",
        type: "error",
      };
    }

    // Check if destination is provided
    if (!input.destination || input.destination.length === 0) {
      return {
        isValid: false,
        message: "Por favor, preencha a cidade de destino.",
        type: "error",
      };
    }

    // Check if origin and destination are different
    if (
      input.origin.toLowerCase().trim() ===
      input.destination.toLowerCase().trim()
    ) {
      return {
        isValid: false,
        message:
          "A origem e o destino devem ser cidades diferentes. Por favor, escolha trajetos distintos.",
        type: "warning",
      };
    }

    // Check if transport mode is selected
    if (!input.transportMode) {
      return {
        isValid: false,
        message: "Por favor, selecione um modo de transporte.",
        type: "error",
      };
    }

    // Check if distance is provided
    if (input.distance === null || isNaN(input.distance)) {
      return {
        isValid: false,
        message:
          "A distância não foi preenchida. Verifique se a rota está disponível ou insira manualmente.",
        type: "error",
      };
    }

    // Validate distance is a positive number
    if (input.distance <= 0) {
      return {
        isValid: false,
        message:
          "A distância deve ser um valor positivo maior que zero (em quilômetros).",
        type: "error",
      };
    }

    // Check distance is reasonable (< 15000 km - max flight distance)
    if (input.distance > 15000) {
      return {
        isValid: false,
        message: "A distância parece ser muito grande. Verifique o valor.",
        type: "warning",
      };
    }

    return { isValid: true, message: "", type: "success" };
  },

  /**
   * Handles form submission
   * @param {Event} event - Form submit event
   */
  handleFormSubmit: function (event) {
    event.preventDefault();

    try {
      // Get user input
      const input = UI.getFormInput();

      // Validate all inputs
      const validation = this.validateInput(input);
      if (!validation.isValid) {
        UI.showError(validation.message, validation.type);
        return;
      }

      // Try to calculate emissions
      let emissions;
      try {
        emissions = Calculator.calculateEmissions(
          input.distance,
          input.transportMode
        );
      } catch (calcError) {
        UI.showError(
          "Erro ao calcular emissões: " + calcError.message,
          "error"
        );
        return;
      }

      // Get comparison data
      let comparison;
      try {
        comparison = Calculator.compareTransportModes(input.distance);
      } catch (compError) {
        UI.showError(
          "Erro ao comparar modos de transporte: " + compError.message,
          "error"
        );
        return;
      }

      // Render results
      UI.renderResults({
        origin: input.origin,
        destination: input.destination,
        distanceKm: input.distance,
        transportMode: input.transportMode,
        emissionsKg: emissions,
      });

      // Render comparison
      UI.renderComparison(input.distance, comparison);

      // Render carbon credits
      UI.renderCarbonCredits(emissions);

      // Scroll to results
      this.scrollToResults();
    } catch (error) {
      UI.showError(
        error.message || "Erro inesperado ao calcular emissões.",
        "error"
      );
    }
  },

  /**
   * Handles the manual distance checkbox toggle
   * @param {Event} event - Change event from checkbox
   */
  handleManualDistanceToggle: function (event) {
    UI.setManualDistanceMode(event.target.checked);
  },

  /**
   * Scrolls the page to the results section smoothly
   */
  scrollToResults: function () {
    const resultsSection = document.getElementById("results");
    if (resultsSection) {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  },

  /**
   * Logs application initialization (for debugging)
   */
  logInitialization: function () {
    console.log("✅ CO2 Emissions Calculator initialized");
    console.log(`📍 Routes available: ${RoutesData.routes.length}`);
    console.log(`🏙️  Cities available: ${RoutesData.getAllCities().length}`);
  },
};

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
