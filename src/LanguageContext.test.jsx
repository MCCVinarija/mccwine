import React from "react";
import { render, screen } from "@testing-library/react";
import { LanguageProvider, LanguageContext } from "./LanguageContext";

describe("LanguageProvider", () => {
  it("defaults to English on first load", () => {
    const Consumer = () => {
      const { language } = React.useContext(LanguageContext);
      return <div data-testid="language">{language}</div>;
    };

    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>
    );

    expect(screen.getByTestId("language")).toHaveTextContent("en");
  });
});
