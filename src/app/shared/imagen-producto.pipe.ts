import { Pipe, PipeTransform } from "@angular/core";
import { apiUrl } from "../utils/api";

@Pipe({ name: "imagenProducto", standalone: true })
export class ImagenProductoPipe implements PipeTransform {
  transform(imagen: string): string {
    return imagen.startsWith("/api/imagenes/")
      ? new URL(imagen, new URL(apiUrl).origin).href
      : imagen;
  }
}
