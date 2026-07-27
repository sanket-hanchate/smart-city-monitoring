import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createComplaintThunk } from '../../redux/slices/complaintSlice';
import LocationPickerMap from '../../components/maps/LocationPickerMap';
import { Building2, Upload, MapPin, AlertCircle, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const departmentsList = [
  'Water',
  'Electricity',
  'Roads',
  'Garbage',
  'Street Lights',
  'Drainage',
  'Traffic',
];

const complaintTypesMap = {
  Water: ['Main Pipeline Burst', 'Dirty Water Supply', 'Low Pressure', 'Water Meter Fault', 'Illegal Water Connection'],
  Electricity: ['Power Outage', 'Low Voltage', 'Transformer Sparking', 'Meter Cable Burning', 'Phase Unbalance'],
  Roads: ['Dangerous Pothole', 'Asphalt Damage', 'Missing Road Sign', 'Footpath Broken', 'Unfinished Road Trench'],
  Garbage: ['Overflowing Dumpster', 'Missed Garbage Pickup', 'Dead Animal Disposal', 'Public Waste Dumping'],
  'Street Lights': ['Dark Street Lamp', 'Continuous Day Burning', 'Poles Leaning', 'Damaged Light Fixture'],
  Drainage: ['Blocked Sewer Drain', 'Stormwater Overflow', 'Manhole Cover Missing', 'Sewage Foul Smell'],
  Traffic: ['Signal Light Malfunction', 'Missing Speed Breaker', 'Traffic Congestion Hazard', 'Damaged Signage'],
};

const CreateComplaint = () => {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || 'Water';

  const [department, setDepartment] = useState(initialDept);
  const [complaintType, setComplaintType] = useState(complaintTypesMap[initialDept]?.[0] || '');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [locationData, setLocationData] = useState({
    latitude: 19.076,
    longitude: 72.8777,
    address: 'Smart City Ward Area',
    city: 'Smart City Metro',
    state: 'State Hub',
    pinCode: '400001',
  });

  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (complaintTypesMap[department]) {
      setComplaintType(complaintTypesMap[department][0]);
    }
  }, [department]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      toast.error('Please enter a detailed description of the issue.');
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('department', department);
    formData.append('complaintType', complaintType);
    formData.append('description', description);
    formData.append('priority', priority);
    formData.append('latitude', locationData.latitude);
    formData.append('longitude', locationData.longitude);
    formData.append('address', locationData.address);
    formData.append('city', locationData.city);
    formData.append('state', locationData.state);
    formData.append('pinCode', locationData.pinCode);

    if (imageFile) {
      formData.append('image', imageFile);
    }

    const result = await dispatch(createComplaintThunk(formData));
    setLoading(false);

    if (createComplaintThunk.fulfilled.match(result)) {
      navigate('/my-complaints');
    }
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
      
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold text-slate-100">Lodge New Civic Complaint</h1>
        <p className="text-xs text-slate-400">
          Complaints are automatically routed to the ward supervisor based on Department & PIN Code.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
        
        {/* Department & Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">Select Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-semibold text-slate-100 focus:outline-none focus:border-brand-500"
            >
              {departmentsList.map((d) => (
                <option key={d} value={d}>
                  {d} Department
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">Complaint Category</label>
            <select
              value={complaintType}
              onChange={(e) => setComplaintType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-semibold text-slate-100 focus:outline-none focus:border-brand-500"
            >
              {(complaintTypesMap[department] || []).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Priority & Description */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">Issue Urgency Level</label>
            <div className="grid grid-cols-4 gap-2">
              {['Low', 'Medium', 'High', 'Urgent'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                    priority === p
                      ? 'bg-brand-600 border-brand-400 text-white shadow-md'
                      : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1.5">Detailed Problem Description</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe exact issue details, landmark, and severity..."
              className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Image Upload Dropzone */}
        <div>
          <label className="text-xs font-bold text-slate-300 block mb-1.5">Attach Proof Photo (Optional)</label>
          <div className="border-2 border-dashed border-slate-700 hover:border-brand-500/50 rounded-2xl p-4 text-center cursor-pointer bg-slate-900/60 relative transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            {imagePreview ? (
              <div className="flex items-center justify-center gap-4">
                <img src={imagePreview} alt="Preview" className="h-20 w-20 object-cover rounded-xl border border-slate-700" />
                <span className="text-xs font-bold text-emerald-400">Photo attached successfully</span>
              </div>
            ) : (
              <div className="space-y-1">
                <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="text-xs font-semibold text-slate-300">Click or Drag Image Here</p>
                <p className="text-[10px] text-slate-500">JPG, PNG, WEBP up to 5MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Map Picker & Address Geocoding */}
        <LocationPickerMap
          onLocationPicked={(info) => setLocationData(info)}
        />

        {/* Form Submission Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2 hover:scale-[1.01]"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span>Submit & Auto-Route Complaint</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

      </form>

    </div>
  );
};

export default CreateComplaint;
