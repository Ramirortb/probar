export interface UsuarioForm {
  id: number,
  nombre_completo: string;
  correo: string;
    tipo_usuario: string;
  fecha_registro: string;
  estado_cuenta: String;
}

export interface UsuarioRequest {
  nombre_completo: string;
  correo: string;
  tipo_usuario: string;
  fecha_registro: string;
  estado_cuenta: String;
}