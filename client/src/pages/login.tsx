import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuthQuery } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { useHologram } from "@/hooks/use-hologram";
import DraggableHologram from "@/components/draggable-hologram";

interface LoginFormData {
  username: string;
  password: string;
}

export default function Login() {
  const [formData, setFormData] = useState<LoginFormData>({
    username: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { login } = useAuthQuery();
  const hologramState = useHologram();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(formData.username, formData.password);
      
      if (success) {
        toast({
          title: "Успешный вход",
          description: "Добро пожаловать в систему!"
        });
        setLocation("/"); // Переход на главную страницу
      } else {
        toast({
          title: "Ошибка входа",
          description: "Неверные учетные данные",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Ошибка сети",
        description: "Не удалось подключиться к серверу",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
      
      <div className="relative w-full max-w-md">
        <Card className="w-full bg-black/80 backdrop-blur-sm border-cyan-500/30 shadow-2xl relative">
          {/* Фиксированная голограмма над надписью BOOOMERANGS */}
          <div className="absolute top-6 left-0 right-0 flex justify-center z-10">
            <DraggableHologram
              isVisible={hologramState.isVisible}
              onClose={hologramState.hideHologram}
              isStreaming={hologramState.isStreaming}
              isListening={hologramState.isListening}
              chatType="wholesale"
              positionMode="absolute"
              hideControls={true}
              storageKey="hologram-login"
            />
          </div>
          
          <CardHeader className="text-center space-y-2 pt-80">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              BOOOMERANGS
            </CardTitle>
            <CardDescription className="text-cyan-300">
              Войдите в систему для доступа к чатам
            </CardDescription>
          </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-cyan-300">
                Имя пользователя
              </Label>
              <Input
                id="username"
                type="text"
                value={formData.username}
                onChange={(e) => handleInputChange("username", e.target.value)}
                className="bg-black/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400"
                placeholder="Введите имя пользователя"
                required
                data-testid="input-username"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-cyan-300">
                Пароль
              </Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="bg-black/50 border-cyan-500/30 text-white placeholder:text-gray-400 focus:border-cyan-400"
                placeholder="Введите пароль"
                required
                data-testid="input-password"
              />
            </div>
            
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
              data-testid="button-login"
            >
              {isLoading ? "Вход..." : "Войти"}
            </Button>
          </form>
        </CardContent>
        </Card>
      </div>
    </div>
  );
}