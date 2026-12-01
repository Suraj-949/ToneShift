const transformText = async (req, res) => {
    try {
        const { text, tone } = req.body;

        // Basic validation
        if (!text || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Text is required'
            });
        }

        if (!tone) {
            return res.status(400).json({
                success: false,
                message: 'Tone is required'
            });
        }

        // Temporary response until AI integration
        return res.status(200).json({
            success: true,
            message: 'Text transformation successful',
            data: {
                originalText: text,
                tone: tone,
                transformedText: `[${tone.toUpperCase()}] ${text}`
            }
        });

    } catch (error) {
        console.error('Transform error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

module.exports = { transformText };
