import React, { createContext, useContext, useState, ReactNode } from "react";

interface RegistrationData {
  firstName: string;
  lastName: string;
  birthday: Date | null;
  gender: "female" | "male" | "other" | null;
  email: string;
  password: string;
}

interface RegistrationContextType {
  registrationData: RegistrationData;
  updateRegistrationData: (data: Partial<RegistrationData>) => void;
  clearRegistrationData: () => void;
}

const defaultRegistrationData: RegistrationData = {
  firstName: "",
  lastName: "",
  birthday: null,
  gender: null,
  email: "",
  password: "",
};

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [registrationData, setRegistrationData] = useState<RegistrationData>(defaultRegistrationData);

  const updateRegistrationData = (data: Partial<RegistrationData>) => {
    setRegistrationData((prev) => ({ ...prev, ...data }));
  };

  const clearRegistrationData = () => {
    setRegistrationData(defaultRegistrationData);
  };

  return (
    <RegistrationContext.Provider
      value={{
        registrationData,
        updateRegistrationData,
        clearRegistrationData,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const context = useContext(RegistrationContext);
  if (context === undefined) {
    throw new Error("useRegistration must be used within a RegistrationProvider");
  }
  return context;
}
