function updateDeviceTable(result: string): void {
  let ul: HTMLElement|null = document.getElementById("dTableBody");
  if(!ul) return;
  let devices: Array<Device> = JSON.parse(result);
  ul.innerHTML = "";
  for (let s of devices) ul.innerHTML += `
    <tr>
        <td>${s.id}</td>
        <td id="name_${s.id}">${s.name}</td>
        <td id="description_${s.id}">${s.description}</td>
        <td id="type_${s.id}">${s.type}</td>
        <td id="state_${s.id}">${s.state}</td>
        <td>
            <a id="delete_${s.id}" miAttr="${s.id}" class="btn-floating btn-small waves-effect waves-light red"><i class="material-icons" miAttr="${s.id}">delete</i></a>
            <a id="edit_${s.id}" miAttr="${s.id}" class="btn-floating btn-small waves-effect waves-light green"><i class="material-icons" miAttr="${s.id}">edit</i></a>
        </td>
    </tr>
  `;
  ul.innerHTML += `
      <tr>
          <td class="center" colspan="5">
              <a class="btn-floating btn-small modal-trigger waves-effect waves-light green" href="#modal1"><i class="material-icons">add</i></a>
          </td>
      </tr>
  `;
  for (let s of devices) {
    let btnDelete: HTMLElement|null = document.getElementById("delete_"+s.id);
    if(btnDelete) btnDelete.addEventListener("click", Main.prototype.deleteDevice);
    let btnEdit: HTMLElement|null = document.getElementById("edit_"+s.id);
    if(btnEdit) btnEdit.addEventListener("click", Main.prototype.updateDeviceForm);
  }
}

class Device implements ResponseListener {
  public id: number;
  public name: string;
  public description: string;
  public state: number;
  public type: number;
  
  constructor(id:number = 0, name:string = "", description:string = "", state:number = 0, type:number = 0) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.state = state;
    this.type = type;
  }

  handlerResponse(status: number, result: string): void {
    if (status == 200) {
      console.log("Operación correcta");
    } else {
      console.log("Algo salio mal " + status);
    }
  }

  public create(): void {
    let fw: FrameWork = new FrameWork();
    fw.ejecutarRequest("POST", "http://localhost:8000/devices", this,{name:this.name, description:this.description, state:this.state, type:this.type});
  }

  public delete(): void {
    let fw: FrameWork = new FrameWork();
    fw.ejecutarRequest("DELETE", "http://localhost:8000/devices/"+this.id, this);
  }

  public update(): void {
    let fw: FrameWork = new FrameWork();
    fw.ejecutarRequest("PUT", "http://localhost:8000/devices/"+this.id, this,{name:this.name, description:this.description, state:this.state, type:this.type});
  }

  
}