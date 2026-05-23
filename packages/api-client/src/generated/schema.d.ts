export interface paths {
  "/health": {
    get: {
      responses: {
        200: {
          content: {
            "application/json": components["schemas"]["Health"];
          };
        };
      };
    };
  };
  "/surveys": {
    get: {
      responses: {
        200: {
          content: {
            "application/json": components["schemas"]["SurveyList"];
          };
        };
      };
    };
    post: {
      requestBody: {
        content: {
          "application/json": components["schemas"]["CreateSurveyInput"];
        };
      };
      responses: {
        201: {
          content: {
            "application/json": components["schemas"]["Survey"];
          };
        };
        400: {
          content: {
            "application/json": components["schemas"]["ErrorResponse"];
          };
        };
      };
    };
  };
}

export interface components {
  schemas: {
    Health: {
      ok: true;
      service: "api";
      timestamp: string;
      redis: "connected" | "unavailable";
    };
    SurveyQuestion: {
      id: string;
      label: string;
      required?: boolean;
    };
    Survey: {
      id: string;
      title: string;
      description?: string;
      questions: components["schemas"]["SurveyQuestion"][];
      createdAt: string;
    };
    CreateSurveyInput: {
      title: string;
      description?: string;
      questions: components["schemas"]["SurveyQuestion"][];
    };
    SurveyList: {
      data: components["schemas"]["Survey"][];
    };
    ErrorResponse: {
      error: string;
      message: string;
    };
  };
}
