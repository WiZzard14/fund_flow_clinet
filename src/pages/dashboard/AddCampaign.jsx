import { useState } from "react";
import toast from "react-hot-toast";
import api, { apiError } from "../../lib/api.js";
import { uploadImage } from "../../lib/uploadImage.js";

export default function AddCampaign() {
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault();

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    setBusy(true);

    try {
      let imageUrl = form.get("imageUrl");
      const file = form.get("imageFile");

      if (file?.size) {
        imageUrl = await uploadImage(file);
      }

      const payload = Object.fromEntries(form.entries());

      delete payload.imageFile;
      payload.imageUrl = imageUrl;

      await api.post("/campaigns", payload);

      formElement.reset();

      toast.success("Campaign submitted for admin approval");
    } catch (error) {
      toast.error(apiError(error));
    } finally {
      setBusy(false);
    }
  };
  return <><div className="dashboard-title"><span className="eyebrow">New campaign</span><h1>Tell a story people will support</h1></div><section className="panel"><form className="form-grid" onSubmit={submit}><label>Campaign title<input name="title" required placeholder="Help us build a solar-powered water pump" /></label><label>Category<select name="category" required>{["Technology","Education","Health","Community","Art","Animals"].map((x) => <option key={x}>{x}</option>)}</select></label><label className="form-span">Campaign story<textarea name="story" rows="7" required /></label><label>Funding goal (credits)<input name="fundingGoal" type="number" min="1" required /></label><label>Minimum contribution<input name="minimumContribution" type="number" min="1" required /></label><label>Deadline<input name="deadline" type="date" required /></label><label>Campaign image URL<input name="imageUrl" type="url" /></label><label>Or upload with imgBB<input name="imageFile" type="file" accept="image/*" /></label><label className="form-span">Reward information<textarea name="rewardInfo" rows="4" required /></label><button disabled={busy} className="btn btn-primary form-span">{busy ? "Submitting…" : "Add Campaign"}</button></form></section></>;
}
