class Main implements ResponseListener {
    public fw: FrameWork;

    constructor() {
        this.fw = new FrameWork();
    }

    handlerResponse(status: number, result: string): void {

        if (status == 200) {
            let ul: HTMLElement|null = document.getElementById("dTableBody");
            if(!ul) return;
            let devices: Array<Device> = JSON.parse(result);
            for (let s of devices) ul.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.description}</td>
                <td>${s.type}</td>
                <td>${s.state}</td>
                <td>
                    <a class="btn-floating btn-small waves-effect waves-light red"><i class="material-icons">delete</i></a>
                    <a class="btn-floating btn-small waves-effect waves-light green"><i class="material-icons">edit</i></a>
                </td>
            </tr>`;
            ul.innerHTML += `
                <tr>
                    <td class="center" colspan="5">
                        <a class="btn-floating btn-small modal-trigger waves-effect waves-light green" href="#modal1"><i class="material-icons">add</i></a>
                    </td>
                </tr>`
        } else {
            console.log("Algo salio mal " + status);
        }
    }

    public buscarDevices(): void {
        this.fw.ejecutarRequest("GET", "http://localhost:8000/devices", this);
        console.log("Termine de hacer la consulta");
    }
}


declare var M:any;
window.addEventListener("load", () => {
    let miClase: Main = new Main();
    miClase.buscarDevices();
    //let boton: HTMLInputElement|null = document.getElementById("btn") as HTMLInputElement|null;
    //if(boton) boton.addEventListener("click", miClase);

    //let btnGuardar: HTMLInputElement|null = document.getElementById("btnGuardar") as HTMLInputElement|null;
    //if(btnGuardar) btnGuardar.addEventListener("click", miClase);

    let modal: HTMLInputElement|null = document.getElementById("modal1") as HTMLInputElement|null;
    M.Modal.init(modal, null);

    let selects: NodeListOf<HTMLSelectElement> = document.querySelectorAll('select');
    M.FormSelect.init(selects, null);
});



