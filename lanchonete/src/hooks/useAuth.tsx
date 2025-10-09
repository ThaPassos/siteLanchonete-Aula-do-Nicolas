import React, { createContext, useContext, useState, useEffect } from "react";

export interface TipoUsuario {
    id: number;
    nomeTipoUsuario: "Usuario" | "Admin";
}

export interface User {
    id: number;
    nomeUsuario: string;
    email: string;
    senha: string;
    tipoUsuario: TipoUsuario;
} 

interface AuthContextType{
    user: User | null;
    login: (user: User) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider : React.FC<{ children: React.ReactNode }> = ({
    children, 
}) => {
    const [user, setUser] = useState<User | null>(() => {
        try {
            const saved = localStorage.getItem("usuarioLogado");
            if (!saved) return null;
            return JSON.parse(saved) as User;
        } catch (error) {
            console.error("Erro ao carregar usuário do localStorage:", error);
            localStorage.removeItem("usuarioLogado");
            return null;
        }
    });

    const login = (newUser: User) => {
        console.log("Login realizado:", newUser);
        console.log("Tipo de usuário:", newUser.tipoUsuario);
        console.log("Nome tipo usuário:", newUser.tipoUsuario?.nomeTipoUsuario);
        setUser(newUser);
        try {
            localStorage.setItem("usuarioLogado", JSON.stringify(newUser));
        } catch (error) {
            console.error("Erro ao salvar no localStorage:", error);
        }
    }

    const logout = () => {
        console.log("Logout realizado");
        setUser(null);
        try {
            localStorage.removeItem("usuarioLogado");
        } catch (error) {
            console.error("Erro ao remover do localStorage:", error);
        }
    }

    useEffect(() => {
        console.log("User state atualizado:", user);
    }, [user]);

    return(
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth deve ser usado dentro do AuthProvider");
    return ctx;
}

export default AuthProvider;