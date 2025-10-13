import ComplaintModel from '../models/Complaint.js';


class ComplaintController {

  // Register Complaint
  static registerComplaint = async (req, res) => {
    try {
      const { title, description, location, city, category, userId } = req.body;

      const image = req.files?.['image']?.[0]?.filename;

      if (title && description && image && location && city && category && userId) {
        const newComplaint = new ComplaintModel({
          title,
          description,
          image,
          location,
          city,
          category,
          userId,
          status: 'pending',
        });

        await newComplaint.save();
        res.status(201).send({ status: 'success', message: 'Complaint Registered Successfully', complaint: newComplaint });
      } else {
        res.status(400).send({ status: 'failed', message: 'All fields are required' });
      }
    } catch (error) {
      res.status(500).send({ status: 'failed', message: 'Server Error', error: error.message });
    }
  };

  // Get Complaints by City and Category
  static getComplaintsByCityAndCategory = async (req, res) => {
    try {
      const { city, category } = req.body;

      if (!city || !category) {
        return res.status(400).send({ status: 'failed', message: 'City and Category are required' });
      }

      const complaints = await ComplaintModel.find({ city, category });
      res.status(200).send({ status: 'success', complaints });
    } catch (error) {
      res.status(500).send({ status: 'failed', message: 'Server Error', error: error.message });
    }
  };

  // Get Complaints by User ID
  static getUserComplaintStatus = async (req, res) => {
    try {
      const { userId } = req.params;

      const complaints = await ComplaintModel.find({ userId }).select('title status updatedAt');
      res.status(200).send({ status: 'success', complaints });
    } catch (error) {
      res.status(500).send({ status: 'failed', message: 'Server Error', error: error.message });
    }
  };
}

export default ComplaintController;
