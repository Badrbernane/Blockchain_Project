import React, { Component } from "react";
import { Card, Label } from "semantic-ui-react";
import AddressText from "./AddressText";

export default class MedicineInfo extends Component {
  render() {
    const { medicineInfo } = this.props;
    const medicineStatusArray = [
      "Chez le fabricant",
      "Pris pour le distributeur",
      "Livre au distributeur",
      "Pris pour le detaillant",
      "Livre au detaillant",
    ];
    const {
      medicineAddress,
      description,
      distributor,
      ownerAddress,
      quantity,
      transporter,
      rawmaterialAddress,
      rawmaterialDescription,
      rawmaterialLocation,
      rawmaterialOwnerName,
      rawmaterialQuantity,
      rawmaterialSupplier,
      rawmaterialTransporter,
      medicineStatus,
    } = medicineInfo;
    console.log(medicineInfo);
    return (
      <div style={{ margin: "40px auto" }}>
        <Card
          style={
            this.props.fullWidth || this.props.distributor
              ? { width: "100%" }
              : { width: "80%", margin: "auto" }
          }
        >
          <Card.Content>
            <Card.Header>
              Informations sur le medicament
              {this.props.distributor && (
                <>
                  {" "}
                  <br></br>
                  <em>Adresse du contrat - </em>{" "}
                  <AddressText address={medicineInfo?.distAddress} />
                </>
              )}
              <Label style={{ float: "right" }} color="teal">
                {medicineStatusArray[medicineStatus]}
              </Label>
            </Card.Header>
            <hr></hr>
            <br></br>
            <Card.Description>
              <div>
                <p>
                  <b>Adresse du medicament</b>
                </p>
                <AddressText address={medicineAddress} />
              </div>
              <br></br>
              <div>
                <p>
                  <b>Description</b>
                </p>
                <span>{description}</span>
              </div>
              <br></br>

              <div>
                <p>
                  <b>Quantite</b>
                </p>
                <span>{quantity}</span>
              </div>
              <br></br>
              <div>
                <p>
                  <b>Adresse du proprietaire</b>
                </p>
                <AddressText address={ownerAddress} />
              </div>
              <br></br>
              <div>
                <p>
                  <b>Adresse du distributeur</b>
                </p>
                <AddressText address={distributor} />
              </div>
              <br></br>
              <div>
                <p>
                  <b>Adresse du transporteur</b>
                </p>
                <AddressText address={transporter} />
              </div>
              <br></br>
              <br></br>
              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid gray",
                  width: "50%",
                  margin: "auto",
                }}
              ></hr>
              <h3>Infos matiere premiere</h3>
              <br></br>
              <div>
                <p>
                  <b>Adresse de matiere premiere</b>
                </p>
                <AddressText address={rawmaterialAddress} />
              </div>
              <br></br>
              <div>
                <p>
                  <b>Nom du proprietaire</b>
                </p>
                <span>{rawmaterialOwnerName}</span>
              </div>
              <br></br>
              <div>
                <p>
                  <b>Description</b>
                </p>
                <span>{rawmaterialDescription}</span>
              </div>
              <br></br>
              <div>
                <p>
                  <b>Localisation</b>
                </p>
                <span>{rawmaterialLocation}</span>
              </div>
              <br></br>
              <div>
                <p>
                  <b>Quantite</b>
                </p>
                <span>{rawmaterialQuantity}</span>
              </div>
              <br></br>
              <div>
                <p>
                  <b>Fournisseur</b>
                </p>
                <AddressText address={rawmaterialSupplier} />
              </div>
              <br></br>
              <div>
                <p>
                  <b>Transporteur</b>
                </p>
                <AddressText address={rawmaterialTransporter} />
              </div>
              <br></br>
            </Card.Description>
          </Card.Content>
        </Card>
      </div>
    );
  }
}
