import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ventanillaService } from '@/services/ventanillaService';
import { useVentanillaStore } from '@/store/useVentanillaStore';
import { LogoEcuSol } from '@/components/common/LogoEcuSol';
import { Boton } from '@/components/common/Boton';
import { Input } from '@/components/common/Input';
import { toast } from 'react-hot-toast';
import { ShieldCheck, Loader2 } from 'lucide-react';


const LoginEmpleado = () => {
  const navigate = useNavigate();
  const setSesion = useVentanillaStore(state => state.login);
  
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await ventanillaService.loginEmpleado(usuario, password);
      // GUARDAMOS TODO EL CONTEXTO
      setSesion(
          data.token, 
          usuario, 
          data.nombreSucursal || 'Matriz', 
          data.sucursalId || 1
      );
      toast.success(`Bienvenido a ${data.nombreSucursal || 'EcuSol'}`);
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || "Credenciales inválidas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-ecusol-fondo">
      {/* Panel Izquierdo (Visual) */}
      <div className="hidden lg:flex w-1/2 bg-ecusol-primario items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('[https://www.transparenttextures.com/patterns/cubes.png](https://www.transparenttextures.com/patterns/cubes.png)')] opacity-10"></div>
        <div className="text-center z-10 text-white p-12">
          <div className="mb-6 flex justify-center">
             <div className="bg-white/10 p-4 rounded-full backdrop-blur-sm">
                <ShieldCheck size={64} />
             </div>
          </div>
          <h1 className="text-4xl font-bold mb-2">Portal de Ventanilla</h1>
          <p className="text-ecusol-secundario font-medium text-lg">Sistema Interno Banco EcuSol</p>
          <p className="mt-8 text-sm text-white/60 max-w-md mx-auto">
            Acceso restringido únicamente a personal autorizado. Todas las operaciones son monitoreadas y auditadas.
          </p>
        </div>
      </div>

      {/* Panel Derecho (Login) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
          <div className="flex flex-col items-center mb-8">
            <LogoEcuSol size={70} className="mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Iniciar Sesión</h2>
            <p className="text-gray-500 text-sm">Ingrese sus credenciales de empleado</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <Input 
              id="user" 
              label="Usuario Corporativo" 
              placeholder="Ej: cajero1"
              value={usuario}
              onChange={e => setUsuario(e.target.value)}
              autoFocus
            />
            
            <Input 
              id="pass" 
              type="password" 
              label="Contraseña" 
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <div className="pt-2">
                <Boton 
                type="submit" 
                className="w-full py-3 text-lg shadow-md hover:shadow-lg transition-all bg-ecusol-primario hover:bg-blue-900"
                disabled={loading}
                >
                {loading ? <Loader2 className="animate-spin" /> : 'Acceder al Sistema'}
                </Boton>
            </div>
          </form>

          <div className="mt-8 text-center border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-400">v2.5.0-stable • Soporte IT: ext 4040</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginEmpleado;