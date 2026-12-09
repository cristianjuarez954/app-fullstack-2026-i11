class Device {
  public id: number;
  public name: string;
  public description: string;
  public state: boolean;
  public type: number;
  
  constructor(id:number = 0, name:string = "", description:string = "", state:boolean = false, type:number = 0) {
      this.id = id;
      this.name = name;
      this.description = description;
      this.state = state;
      this.type = type;
  }
  
}