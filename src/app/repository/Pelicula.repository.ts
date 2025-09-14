import { Conn } from "../services/conn";

export class PeliculaRepository {
    public async select(conn: Conn) {
        if (!conn.database) {
            await conn.createDataBase();
        }
        const select = "SELECT id, nombre, descripcion,imagen FROM pelicula";
        return await conn.database.executeSql(
            select,
            []
        ).catch((error) => {
            console.log('error al actualizar', error);
        })
    }

    public async insert(conn: Conn, nombre: string, descripcion: string, imagen: string) {
        if (!conn.database) {
            await conn.createDataBase();
        }
        const select = "INSERT INTO pelicula(nombre, descripcion, imagen) VALUES(?, ?, ?)";
        return await conn.database.executeSql(
            select,
            [
                nombre,
                descripcion,
                imagen
            ]
        ).catch((error) => {
            console.log('error al actualizar', error);
        });
    }

    public async getById(conn: Conn, id: number) {
        if (!conn.database) {
            await conn.createDataBase();
        }
        const select = "SELECT nombre, descripcion, imagen FROM pelicula WHERE id = ?";
        return await conn.database.executeSql(
            select,
            [id]
        ).catch((error) => {
            console.log('error al actualizar', error);
        });
    }

    public async delete(conn: Conn, id: number) {
        if (!conn.database) {
            await conn.createDataBase();
        }
        const select = "DELETE FROM pelicula WHERE id = ?";
        return await conn.database.executeSql(
            select,
            [id]
        ).catch((error) => {
            console.log('error al actualizar', error);
        });
    }

    public async update(conn: Conn, id: number, nombre: string, descripcion: string, imagen: string) {
        if (!conn.database) {
            await conn.createDataBase();
        }
        const select = "UPDATE pelicula SET nombre = ?, descripcion = ?, imagen = ? WHERE id = ?";
        return await conn.database.executeSql(
            select,
            [
                nombre,
                descripcion,
                imagen,
                id
            ]
        ).catch((error) => {
            console.log('error al actualizar', error);
        });
    }
}