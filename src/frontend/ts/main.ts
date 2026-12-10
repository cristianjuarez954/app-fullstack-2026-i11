class Main implements ResponseListener {
    public fw: FrameWork;

    constructor() {
        this.fw = new FrameWork();
    }

    handlerResponse(status: number, result: string): void {
        if (status == 200) {
            console.log("Operación correcta");
            updateDeviceTable(result);
        } else {
            console.log("Algo salio mal " + status);
        }
    }

    public searchDevices(): void {
        this.fw.ejecutarRequest("GET", "http://localhost:8000/devices", this);
    }

    public createDevice(): void {
        let fw: FrameWork = new FrameWork();
        let name: HTMLInputElement|null = document.getElementById("name") as HTMLInputElement|null;
        let description: HTMLInputElement|null = document.getElementById("description") as HTMLInputElement|null;
        let state: HTMLInputElement|null = document.getElementById("state") as HTMLInputElement|null;
        let type: HTMLSelectElement|null = document.getElementById("type") as HTMLSelectElement|null;

        let device: Device = new Device(0, name?.value || "", description?.value || "", parseInt(state?.value || "0"), parseInt(type?.value || "0"));
        device.create();
        fw.ejecutarRequest("GET", "http://localhost:8000/devices", new Main());
    }

    public deleteDevice(): void {
        let id: HTMLInputElement|null = document.getElementById("id") as HTMLInputElement|null;

        let device: Device = new Device(parseInt(id?.value || "0"));
        device.delete();
    }

    public updateDevice(): void {
        let id: HTMLInputElement|null = document.getElementById("id") as HTMLInputElement|null;
        let name: HTMLInputElement|null = document.getElementById("name") as HTMLInputElement|null;
        let description: HTMLInputElement|null = document.getElementById("description") as HTMLInputElement|null;
        let state: HTMLInputElement|null = document.getElementById("state") as HTMLInputElement|null;
        let type: HTMLSelectElement|null = document.getElementById("type") as HTMLSelectElement|null;

        let device: Device = new Device(parseInt(id?.value || "0"), name?.value || "", description?.value || "", state?.checked || false, parseInt(type?.value || "0"));
        device.update();
    }
}


declare var M:any;
window.addEventListener("load", () => {
    let miClase: Main = new Main();
    miClase.searchDevices();
    //let boton: HTMLInputElement|null = document.getElementById("btn") as HTMLInputElement|null;
    //if(boton) boton.addEventListener("click", miClase);

    let btnGuardar: HTMLInputElement|null = document.getElementById("btnGuardar") as HTMLInputElement|null;
    if(btnGuardar) btnGuardar.addEventListener("click", miClase.createDevice);

    let modal: HTMLInputElement|null = document.getElementById("modal1") as HTMLInputElement|null;
    M.Modal.init(modal, null);

    let selects: NodeListOf<HTMLSelectElement> = document.querySelectorAll('select');
    M.FormSelect.init(selects, null);
});



