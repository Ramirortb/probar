import axios from 'axios';
import type { UsuarioForm, UsuarioRequest } from './usuario_types';

const API_URL = import.meta.env.VITE_API_URL;

export const obtenerusuario = async (): Promise<UsuarioForm[]> => {
  const res = await axios.get(`${API_URL}/usuario`);
  return res.data;
};
export const enviarUsuario = async (data: UsuarioRequest) => {
  await axios.post(`${API_URL}/usuario`, data);
};
export const actualizarusuario = async (id: number, nombre_completo: string, correo: string, tipo_usuario: string, fecha_registro: string, estado_cuenta: string) => {
  const res = await axios.put(`${API_URL}/usuario/${id}, ${ nombre_completo }, ${correo}, ${tipo_usuario}, ${fecha_registro}, ${estado_cuenta}`)
  return res.data;
};

export const eliminarUsuario = async (id: number) => {
  const res = await axios.delete(`${API_URL}/usuario/${id}`);
  return res.data;
};