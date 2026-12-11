declare var M:any;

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

        let modal: HTMLElement|null = document.getElementById("modal1");
        var instance = M.Modal.getInstance(modal);
        instance.close();
    }

    public deleteDevice(object: Event): void {
        let fw: FrameWork = new FrameWork();
        let elementoClick: HTMLInputElement = <HTMLInputElement>object.target;
        let id: string|null = elementoClick.getAttribute("miAttr");

        let device: Device = new Device(parseInt(id || "0"));
        device.delete();
        fw.ejecutarRequest("GET", "http://localhost:8000/devices", new Main());
    }

    public updateDevice(): void {
        let fw: FrameWork = new FrameWork();
        let id: HTMLInputElement|null = document.getElementById("id") as HTMLInputElement|null;
        let name: HTMLInputElement|null = document.getElementById("name_edit") as HTMLInputElement|null;
        let description: HTMLInputElement|null = document.getElementById("description_edit") as HTMLInputElement|null;
        let state: HTMLInputElement|null = document.getElementById("state_edit") as HTMLInputElement|null;
        let type: HTMLSelectElement|null = document.getElementById("type_edit") as HTMLSelectElement|null;
        console.log("id: "+id?.value+" name: "+name?.value+" description: "+description?.value+" state: "+state?.value+" type: "+type?.value);
        let device: Device = new Device(parseInt(id?.value || "0"), name?.value || "", description?.value || "", parseInt(state?.value || "0"), parseInt(type?.value || "0"));
        device.update();
        fw.ejecutarRequest("GET", "http://localhost:8000/devices", new Main());

        let modal: HTMLElement|null = document.getElementById("modal2");
        var instance = M.Modal.getInstance(modal);
        instance.close();
    }

    public updateDeviceForm(object: Event): void {
        let elementoClick: HTMLInputElement = <HTMLInputElement>object.target;
        let modal: HTMLElement|null = document.getElementById("modal2");
        var instance = M.Modal.getInstance(modal);

        let id: string|null = elementoClick.getAttribute("miAttr");
        let name= document.getElementById("name_"+id) as HTMLInputElement|null;
        let description= document.getElementById("description_"+id) as HTMLInputElement|null;
        let state= document.getElementById("state_"+id) as HTMLInputElement|null;
        let type= document.getElementById("type_"+id) as HTMLInputElement|null;

        let id_edit: HTMLInputElement|null = document.getElementById("id") as HTMLInputElement|null;
        let name_edit: HTMLInputElement|null = document.getElementById("name_edit") as HTMLInputElement|null;
        let description_edit: HTMLInputElement|null = document.getElementById("description_edit") as HTMLInputElement|null;
        let state_edit: HTMLInputElement|null = document.getElementById("state_edit") as HTMLInputElement|null;
        let type_edit: HTMLSelectElement|null = document.getElementById("type_edit") as HTMLSelectElement|null;

        console.log("id: "+id+" name: "+name?.innerText+" description: "+description?.innerText+" state: "+state?.innerText+" type: "+type?.innerText);

        id_edit!.value = id || "";
        id_edit!.nextElementSibling!.classList.add("active");
        name_edit!.value = name?.innerText || "";
        name_edit!.nextElementSibling!.classList.add("active");
        description_edit!.value = description?.innerText || "";
        description_edit!.nextElementSibling!.classList.add("active");
        state_edit!.value = state?.innerText || "";
        type_edit!.value = type?.innerText || "";
        type_edit!.options[parseInt(type?.innerText || "0")+1].selected = true;
        M.FormSelect.init(type_edit);

        instance.open();
    }
}


window.addEventListener("load", () => {
    let miClase: Main = new Main();
    miClase.searchDevices();
    
    let btnGuardar: HTMLInputElement|null = document.getElementById("btnGuardar") as HTMLInputElement|null;
    if(btnGuardar) btnGuardar.addEventListener("click", miClase.createDevice);

    let btnEdit: HTMLInputElement|null = document.getElementById("btnEdit") as HTMLInputElement|null;
    if(btnEdit) btnEdit.addEventListener("click", miClase.updateDevice);

    let modal: NodeListOf<HTMLSelectElement> = document.querySelectorAll('.modal');
    M.Modal.init(modal, null);

    let selects: NodeListOf<HTMLSelectElement> = document.querySelectorAll('select');
    M.FormSelect.init(selects, null);
});



