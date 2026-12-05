"use client"

import { Authenticator } from "@aws-amplify/ui-react";
import Auth from "./(auth)/authProvider";
import { TooltipProvider } from "@/components/ui/tooltip"
import StoreProvider from "@/state/redux";

const Providers = ({ children } : {children: React.ReactNode}) => {
    return (
        <StoreProvider>
            <Authenticator.Provider>
              <Auth>   
                <TooltipProvider>
                  {children}
                </TooltipProvider>
              </Auth>
            </Authenticator.Provider>
        </StoreProvider>
    )
}

export default Providers;